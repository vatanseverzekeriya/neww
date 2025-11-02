const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyAltCoin", function () {
  let myAltCoin;
  let owner;
  let addr1;
  let addr2;

  const INITIAL_SUPPLY = 10_000_000;
  const MAX_SUPPLY = ethers.parseEther("100000000");

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const MyAltCoin = await ethers.getContractFactory("MyAltCoin");
    myAltCoin = await MyAltCoin.deploy(INITIAL_SUPPLY);
    await myAltCoin.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right name and symbol", async function () {
      expect(await myAltCoin.name()).to.equal("MyAltCoin");
      expect(await myAltCoin.symbol()).to.equal("MAC");
    });

    it("Should assign the initial supply to the owner", async function () {
      const ownerBalance = await myAltCoin.balanceOf(owner.address);
      expect(await myAltCoin.totalSupply()).to.equal(ownerBalance);
    });

    it("Should set the right owner", async function () {
      expect(await myAltCoin.owner()).to.equal(owner.address);
    });

    it("Should have 18 decimals", async function () {
      expect(await myAltCoin.decimals()).to.equal(18);
    });

    it("Should have correct max supply", async function () {
      expect(await myAltCoin.MAX_SUPPLY()).to.equal(MAX_SUPPLY);
    });
  });

  describe("Transactions", function () {
    it("Should transfer tokens between accounts", async function () {
      const amount = ethers.parseEther("50");

      await myAltCoin.transfer(addr1.address, amount);
      const addr1Balance = await myAltCoin.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(amount);

      await myAltCoin.connect(addr1).transfer(addr2.address, amount);
      const addr2Balance = await myAltCoin.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(amount);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const initialOwnerBalance = await myAltCoin.balanceOf(owner.address);
      const amount = ethers.parseEther("1");

      await expect(
        myAltCoin.connect(addr1).transfer(owner.address, amount)
      ).to.be.reverted;

      expect(await myAltCoin.balanceOf(owner.address)).to.equal(
        initialOwnerBalance
      );
    });

    it("Should update balances after transfers", async function () {
      const initialOwnerBalance = await myAltCoin.balanceOf(owner.address);
      const amount1 = ethers.parseEther("100");
      const amount2 = ethers.parseEther("50");

      await myAltCoin.transfer(addr1.address, amount1);
      await myAltCoin.transfer(addr2.address, amount2);

      const finalOwnerBalance = await myAltCoin.balanceOf(owner.address);
      expect(finalOwnerBalance).to.equal(initialOwnerBalance - amount1 - amount2);

      const addr1Balance = await myAltCoin.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(amount1);

      const addr2Balance = await myAltCoin.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(amount2);
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint new tokens", async function () {
      const mintAmount = 1000;
      await myAltCoin.mint(addr1.address, mintAmount);

      const balance = await myAltCoin.balanceOf(addr1.address);
      expect(balance).to.equal(ethers.parseEther(mintAmount.toString()));
    });

    it("Should not allow non-owner to mint", async function () {
      await expect(
        myAltCoin.connect(addr1).mint(addr2.address, 1000)
      ).to.be.reverted;
    });

    it("Should not allow minting beyond max supply", async function () {
      // Try to mint more than max supply allows
      await expect(
        myAltCoin.mint(addr1.address, 100_000_000)
      ).to.be.revertedWith("Minting would exceed maximum supply");
    });

    it("Should emit TokensMinted event", async function () {
      const mintAmount = 1000;
      await expect(myAltCoin.mint(addr1.address, mintAmount))
        .to.emit(myAltCoin, "TokensMinted")
        .withArgs(addr1.address, ethers.parseEther(mintAmount.toString()));
    });
  });

  describe("Burning", function () {
    it("Should allow token holders to burn their tokens", async function () {
      const burnAmount = ethers.parseEther("100");
      const initialBalance = await myAltCoin.balanceOf(owner.address);

      await myAltCoin.burn(burnAmount);

      const finalBalance = await myAltCoin.balanceOf(owner.address);
      expect(finalBalance).to.equal(initialBalance - burnAmount);
    });

    it("Should emit TokensBurned event", async function () {
      const burnAmount = ethers.parseEther("100");

      await expect(myAltCoin.burn(burnAmount))
        .to.emit(myAltCoin, "TokensBurned")
        .withArgs(owner.address, burnAmount);
    });

    it("Should fail if trying to burn more than balance", async function () {
      await expect(
        myAltCoin.connect(addr1).burn(ethers.parseEther("1"))
      ).to.be.reverted;
    });
  });

  describe("Pausable", function () {
    it("Should allow owner to pause", async function () {
      await myAltCoin.pause();
      expect(await myAltCoin.paused()).to.equal(true);
    });

    it("Should allow owner to unpause", async function () {
      await myAltCoin.pause();
      await myAltCoin.unpause();
      expect(await myAltCoin.paused()).to.equal(false);
    });

    it("Should not allow transfers when paused", async function () {
      await myAltCoin.pause();

      await expect(
        myAltCoin.transfer(addr1.address, ethers.parseEther("100"))
      ).to.be.reverted;
    });

    it("Should allow transfers when unpaused", async function () {
      await myAltCoin.pause();
      await myAltCoin.unpause();

      const amount = ethers.parseEther("100");
      await expect(myAltCoin.transfer(addr1.address, amount)).to.not.be.reverted;
    });

    it("Should not allow non-owner to pause", async function () {
      await expect(
        myAltCoin.connect(addr1).pause()
      ).to.be.reverted;
    });
  });

  describe("Ownership", function () {
    it("Should transfer ownership", async function () {
      await myAltCoin.transferOwnership(addr1.address);
      expect(await myAltCoin.owner()).to.equal(addr1.address);
    });

    it("Should not allow non-owner to transfer ownership", async function () {
      await expect(
        myAltCoin.connect(addr1).transferOwnership(addr2.address)
      ).to.be.reverted;
    });
  });
});
