// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/**
 * @title MyAltCoin
 * @dev Advanced ERC-20 Token with multiple features:
 * - Mintable: Owner can mint new tokens
 * - Burnable: Token holders can burn their tokens
 * - Pausable: Owner can pause/unpause all transfers
 * - Permit: Gasless approvals using EIP-2612
 */
contract MyAltCoin is ERC20, ERC20Burnable, ERC20Pausable, Ownable, ERC20Permit {

    // Maximum supply cap (100 million tokens)
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10**18;

    // Events
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);

    /**
     * @dev Constructor that gives msg.sender all of initial tokens.
     * @param initialSupply Initial supply of tokens (in whole tokens, will be multiplied by 10^18)
     */
    constructor(uint256 initialSupply)
        ERC20("MyAltCoin", "MAC")
        Ownable(msg.sender)
        ERC20Permit("MyAltCoin")
    {
        require(initialSupply * 10**18 <= MAX_SUPPLY, "Initial supply exceeds maximum supply");
        _mint(msg.sender, initialSupply * 10**18);
    }

    /**
     * @dev Mint new tokens. Only owner can call this.
     * @param to Address to receive the minted tokens
     * @param amount Amount of tokens to mint (in whole tokens)
     */
    function mint(address to, uint256 amount) public onlyOwner {
        require(totalSupply() + amount * 10**18 <= MAX_SUPPLY, "Minting would exceed maximum supply");
        _mint(to, amount * 10**18);
        emit TokensMinted(to, amount * 10**18);
    }

    /**
     * @dev Pause all token transfers. Only owner can call this.
     */
    function pause() public onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause all token transfers. Only owner can call this.
     */
    function unpause() public onlyOwner {
        _unpause();
    }

    /**
     * @dev Override burn function to emit custom event
     */
    function burn(uint256 amount) public override {
        super.burn(amount);
        emit TokensBurned(msg.sender, amount);
    }

    /**
     * @dev Override burnFrom function to emit custom event
     */
    function burnFrom(address account, uint256 amount) public override {
        super.burnFrom(account, amount);
        emit TokensBurned(account, amount);
    }

    /**
     * @dev Hook that is called before any transfer of tokens.
     * This includes minting and burning.
     */
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }

    /**
     * @dev Returns the number of decimals used for token amounts.
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }
}
