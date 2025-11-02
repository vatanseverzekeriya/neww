# 🪙 MyAltCoin (MAC)

**MyAltCoin** profesyonel bir ERC-20 token projesidir. Modern blockchain teknolojisi kullanılarak geliştirilmiş, tam özellikli bir kripto para birimidir.

## ✨ Özellikler

- **ERC-20 Uyumlu**: Ethereum standartlarına tam uyumlu
- **Mintable**: Sahip yeni token basabilir (maksimum arz limitine kadar)
- **Burnable**: Token sahipleri tokenlarını yakabilir
- **Pausable**: Acil durumlarda tüm transferler durdurulabilir
- **Ownable**: Merkezi yönetim kontrolü
- **Permit (EIP-2612)**: Gazsız onaylar için meta-transaction desteği

## 📊 Token Bilgileri

| Özellik | Değer |
|---------|-------|
| İsim | MyAltCoin |
| Sembol | MAC |
| Decimals | 18 |
| Başlangıç Arzı | 10,000,000 MAC |
| Maksimum Arz | 100,000,000 MAC |

## 🚀 Kurulum

### Gereksinimler

- Node.js >= 16.0.0
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. `.env` dosyası oluşturun:
```bash
cp .env.example .env
```

3. `.env` dosyasını düzenleyin ve gerekli bilgileri girin:
```env
PRIVATE_KEY=your_wallet_private_key
SEPOLIA_RPC_URL=your_rpc_url
ETHERSCAN_API_KEY=your_etherscan_api_key
```

## 🛠️ Kullanım

### Kontratı Derleme

```bash
npm run compile
```

### Testleri Çalıştırma

```bash
npm test
```

### Yerel Ağa Deploy Etme

```bash
npx hardhat node
```

Başka bir terminalde:
```bash
npm run deploy
```

### Testnet'e Deploy Etme (Sepolia)

```bash
npm run deploy:testnet
```

### Mainnet'e Deploy Etme

⚠️ **DİKKAT**: Mainnet'e deploy etmeden önce her şeyi testnet'te test edin!

```bash
npx hardhat run scripts/deploy.js --network mainnet
```

## 🔧 Desteklenen Ağlar

- Ethereum Mainnet
- Ethereum Sepolia (Testnet)
- Binance Smart Chain (BSC)
- BSC Testnet
- Polygon
- Polygon Mumbai (Testnet)

## 📝 Smart Contract Fonksiyonları

### Okuma Fonksiyonları

- `name()`: Token adı
- `symbol()`: Token sembolü
- `decimals()`: Token ondalık basamak sayısı
- `totalSupply()`: Toplam arz
- `MAX_SUPPLY()`: Maksimum arz limiti
- `balanceOf(address)`: Bir adresin bakiyesi
- `owner()`: Kontrat sahibinin adresi
- `paused()`: Kontratın duraklatılma durumu

### Yazma Fonksiyonları

#### Herkes İçin
- `transfer(address to, uint256 amount)`: Token gönder
- `approve(address spender, uint256 amount)`: Harcama yetkisi ver
- `transferFrom(address from, address to, uint256 amount)`: Onaylı transfer
- `burn(uint256 amount)`: Token yak
- `permit(...)`: Gazsız onay (EIP-2612)

#### Sadece Sahip İçin
- `mint(address to, uint256 amount)`: Yeni token bas
- `pause()`: Tüm transferleri duraklat
- `unpause()`: Transferleri tekrar başlat
- `transferOwnership(address newOwner)`: Sahipliği devret

## 🔒 Güvenlik

- OpenZeppelin sözleşmeleri kullanılarak güvenli bir şekilde geliştirilmiştir
- Maksimum arz limiti vardır (enflasyona karşı koruma)
- Duraklama mekanizması acil durumlar için
- Sahiplik kontrollü yönetim fonksiyonları

## 🧪 Test ve Doğrulama

### Kontratı Etherscan'de Doğrulama

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> <INITIAL_SUPPLY>
```

Örnek:
```bash
npx hardhat verify --network sepolia 0x1234... 10000000
```

## 📖 Örnek Kullanımlar

### MetaMask'e Token Ekleme

1. MetaMask'i açın
2. "Import tokens" seçeneğine tıklayın
3. Contract adresini girin
4. Token sembolü ve decimals otomatik yüklenecektir

### Web3.js ile Etkileşim

```javascript
const Web3 = require('web3');
const web3 = new Web3('YOUR_RPC_URL');

const contractAddress = 'YOUR_CONTRACT_ADDRESS';
const abi = [...]; // Contract ABI

const contract = new web3.eth.Contract(abi, contractAddress);

// Bakiye sorgulama
const balance = await contract.methods.balanceOf('ADDRESS').call();

// Token gönderme
await contract.methods.transfer('TO_ADDRESS', '1000000000000000000').send({
  from: 'YOUR_ADDRESS',
  gas: 100000
});
```

## 🤝 Katkıda Bulunma

Katkılar memnuniyetle karşılanır! Lütfen pull request gönderin veya issue açın.

## 📄 Lisans

MIT License

## ⚠️ Sorumluluk Reddi

Bu proje eğitim ve geliştirme amaçlıdır. Gerçek para kullanmadan önce kapsamlı testler yapın ve profesyonel bir güvenlik denetimi yaptırın.

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

---

**Mutlu Kodlamalar! 🚀**
