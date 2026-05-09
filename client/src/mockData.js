export const MOCK_PHONES = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 159900,
    image: "https://picsum.photos/seed/iphone15/400/600",
    purchaseLinks: [
      { site: "Amazon", price: 159900, url: "https://amazon.in" },
      { site: "Flipkart", price: 154900, url: "https://flipkart.com" },
      { site: "Apple Store", price: 159900, url: "https://apple.com/in" }
    ],
    samplePhotos: [
      "https://picsum.photos/seed/iphone-sample1/800/600",
      "https://picsum.photos/seed/iphone-sample2/800/600",
      "https://picsum.photos/seed/iphone-sample3/800/600"
    ],
    specs: { 
      processor: "A17 Pro (3nm)",
      ram: "8GB LPDDR5X",
      storage: "256GB/512GB/1TB",
      battery: "4441 mAh",
      display: "6.7\" LTPO Super Retina XDR OLED, 120Hz",
      camera: "48MP Main + 12MP Telephoto (5x) + 12MP Ultra Wide",
      charging: "25W Wired, 15W MagSafe",
      antutuScore: 1641883,
      repairabilityScore: 4,
      gpuScore: 98
    },
    trending: false
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 129999,
    image: "https://picsum.photos/seed/s24ultra/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12GB LPDDR5X",
      storage: "256GB/512GB/1TB",
      battery: "5000 mAh",
      display: "6.8\" Dynamic LTPO AMOLED 2X, 120Hz",
      camera: "200MP Main + 50MP Periscope + 10MP Telephoto + 12MP Ultra Wide",
      charging: "45W Wired, 15W Wireless",
      antutuScore: 1814869,
      repairabilityScore: 9,
      gpuScore: 99
    },
    trending: true,
    purchaseLinks: [
      { site: "Amazon", price: 129999, url: "https://amazon.in" },
      { site: "Flipkart", price: 124999, url: "https://flipkart.com" },
      { site: "Samsung Store", price: 129999, url: "https://samsung.com" }
    ],
    samplePhotos: [
      "https://picsum.photos/seed/s24-sample1/800/600",
      "https://picsum.photos/seed/s24-sample2/800/600"
    ]
  },
  {
    id: "3",
    name: "Google Pixel 8 Pro",
    brand: "Google",
    price: 106999,
    image: "https://picsum.photos/seed/pixel8pro/400/600",
    specs: { 
      processor: "Google Tensor G3 (4nm)",
      ram: "12GB LPDDR5X",
      storage: "128GB/256GB/512GB/1TB",
      battery: "5050 mAh",
      display: "6.7\" LTPO OLED, 120Hz",
      camera: "50MP Main + 48MP Telephoto (5x) + 48MP Ultra Wide",
      charging: "30W Wired, 23W Wireless",
      antutuScore: 1142984,
      repairabilityScore: 7,
      gpuScore: 85
    },
    trending: true,
    purchaseLinks: [
      { site: "Flipkart", price: 106999, url: "https://flipkart.com" },
      { site: "Google Store", price: 106999, url: "https://store.google.com" }
    ]
  },
  {
    id: "4",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 64999,
    image: "https://picsum.photos/seed/oneplus12/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3 (4nm)",
      ram: "12GB/16GB/24GB LPDDR5X",
      storage: "256GB/512GB/1TB",
      battery: "5400 mAh",
      display: "6.82\" LTPO AMOLED, 120Hz",
      camera: "50MP Main + 64MP Periscope + 48MP Ultra Wide",
      charging: "100W Wired, 50W Wireless",
      antutuScore: 1741883,
      repairabilityScore: 6,
      gpuScore: 97
    },
    trending: true,
    purchaseLinks: [
      { site: "Amazon", price: 64999, url: "https://amazon.in" },
      { site: "OnePlus Store", price: 64999, url: "https://oneplus.in" }
    ]
  },
  {
    id: "5",
    name: "iPhone 16 Plus",
    brand: "Apple",
    price: 89900,
    image: "https://picsum.photos/seed/iphone16plus/400/600",
    specs: { 
      processor: "A18 (3nm)",
      ram: "8GB LPDDR5X",
      storage: "128GB/256GB/512GB",
      battery: "4674 mAh",
      display: "6.7\" Super Retina XDR OLED, 60Hz",
      camera: "48MP Main + 12MP Ultra Wide",
      charging: "25W Wired, 15W MagSafe",
      antutuScore: 1520000,
      repairabilityScore: 7,
      gpuScore: 92
    },
    trending: true,
    purchaseLinks: [
      { site: "Apple Store", price: 89900, url: "https://apple.com/in" },
      { site: "Amazon", price: 89900, url: "https://amazon.in" }
    ]
  },
  {
    id: "6",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 99999,
    image: "https://picsum.photos/seed/xiaomi14ultra/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "16GB LPDDR5X",
      storage: "512GB",
      battery: "5000 mAh",
      display: "6.73\" LTPO AMOLED, 120Hz",
      camera: "50MP Main (1-inch) + 50MP Telephoto + 50MP Periscope + 50MP Ultra Wide",
      charging: "90W Wired, 80W Wireless",
      antutuScore: 2100000,
      repairabilityScore: 5,
      gpuScore: 99
    },
    trending: true,
    purchaseLinks: [
      { site: "Mi Store", price: 99999, url: "https://mi.com/in" },
      { site: "Amazon", price: 99999, url: "https://amazon.in" }
    ]
  },
  {
    id: "7",
    name: "Nothing Phone (2)",
    brand: "Nothing",
    price: 39999,
    image: "https://picsum.photos/seed/nothing2/400/600",
    specs: { 
      processor: "Snapdragon 8+ Gen 1",
      ram: "8GB/12GB",
      storage: "128GB/256GB/512GB",
      battery: "4700 mAh",
      display: "6.7\" LTPO OLED, 120Hz",
      camera: "50MP Main + 50MP Ultra Wide",
      charging: "45W Wired, 15W Wireless",
      antutuScore: 1100000,
      repairabilityScore: 8,
      gpuScore: 82
    },
    trending: true,
    purchaseLinks: [
      { site: "Flipkart", price: 39999, url: "https://flipkart.com" }
    ]
  },
  {
    id: "8",
    name: "Asus ROG Phone 8 Pro",
    brand: "Asus",
    price: 94999,
    image: "https://picsum.photos/seed/rog8/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "16GB/24GB",
      storage: "512GB/1TB",
      battery: "5500 mAh",
      display: "6.78\" LTPO AMOLED, 165Hz",
      camera: "50MP Main + 32MP Telephoto + 13MP Ultra Wide",
      charging: "65W Wired, 15W Wireless",
      antutuScore: 2200000,
      repairabilityScore: 4,
      gpuScore: 100
    },
    trending: true,
    purchaseLinks: [
      { site: "Asus Store", price: 94999, url: "https://asus.com" }
    ]
  },
  {
    id: "9",
    name: "Sony Xperia 1 VI",
    brand: "Sony",
    price: 119999,
    image: "https://picsum.photos/seed/xperia1vi/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB/512GB",
      battery: "5000 mAh",
      display: "6.5\" LTPO OLED, 120Hz",
      camera: "48MP Main + 12MP Telephoto (Continuous Zoom) + 12MP Ultra Wide",
      charging: "30W Wired, 15W Wireless",
      antutuScore: 1800000,
      repairabilityScore: 6,
      gpuScore: 96
    },
    trending: true
  },
  {
    id: "10",
    name: "Motorola Edge 50 Pro",
    brand: "Motorola",
    price: 31999,
    image: "https://picsum.photos/seed/edge50pro/400/600",
    specs: { 
      processor: "Snapdragon 7 Gen 3",
      ram: "8GB/12GB",
      storage: "256GB",
      battery: "4500 mAh",
      display: "6.7\" P-OLED, 144Hz",
      camera: "50MP Main + 10MP Telephoto + 13MP Ultra Wide",
      charging: "125W Wired, 50W Wireless",
      antutuScore: 850000,
      repairabilityScore: 7,
      gpuScore: 75
    },
    trending: true
  },
  {
    id: "11",
    name: "Vivo X100 Pro",
    brand: "Vivo",
    price: 89999,
    image: "https://picsum.photos/seed/vivox100pro/400/600",
    specs: { 
      processor: "Dimensity 9300",
      ram: "16GB",
      storage: "512GB",
      battery: "5400 mAh",
      display: "6.78\" LTPO AMOLED, 120Hz",
      camera: "50MP Main (1-inch) + 50MP Periscope + 50MP Ultra Wide",
      charging: "100W Wired, 50W Wireless",
      antutuScore: 2050000,
      repairabilityScore: 5,
      gpuScore: 98
    },
    trending: true
  },
  {
    id: "12",
    name: "Oppo Find X7 Ultra",
    brand: "Oppo",
    price: 74999,
    image: "https://picsum.photos/seed/findx7ultra/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB/16GB",
      storage: "256GB/512GB",
      battery: "5000 mAh",
      display: "6.82\" LTPO AMOLED, 120Hz",
      camera: "50MP Main + 50MP Periscope (3x) + 50MP Periscope (6x) + 50MP Ultra Wide",
      charging: "100W Wired, 50W Wireless",
      antutuScore: 1950000,
      repairabilityScore: 5,
      gpuScore: 97
    },
    trending: true
  },
  {
    id: "13",
    name: "Realme GT 6",
    brand: "Realme",
    price: 40999,
    image: "https://picsum.photos/seed/realmegt6/400/600",
    specs: { 
      processor: "Snapdragon 8s Gen 3",
      ram: "8GB/12GB/16GB",
      storage: "256GB/512GB",
      battery: "5500 mAh",
      display: "6.78\" LTPO AMOLED, 120Hz",
      camera: "50MP Main + 50MP Telephoto + 8MP Ultra Wide",
      charging: "120W Wired",
      antutuScore: 1500000,
      repairabilityScore: 7,
      gpuScore: 88
    },
    trending: true
  },
  {
    id: "14",
    name: "iQOO 12",
    brand: "iQOO",
    price: 52999,
    image: "https://picsum.photos/seed/iqoo12/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB/16GB",
      storage: "256GB/512GB",
      battery: "5000 mAh",
      display: "6.78\" LTPO AMOLED, 144Hz",
      camera: "50MP Main + 64MP Periscope + 50MP Ultra Wide",
      charging: "120W Wired",
      antutuScore: 2000000,
      repairabilityScore: 6,
      gpuScore: 99
    },
    trending: true
  },
  {
    id: "15",
    name: "Poco F6 Pro",
    brand: "Poco",
    price: 35999,
    image: "https://picsum.photos/seed/pocof6pro/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 2",
      ram: "12GB/16GB",
      storage: "256GB/512GB/1TB",
      battery: "5000 mAh",
      display: "6.67\" OLED, 120Hz",
      camera: "50MP Main + 8MP Ultra Wide + 2MP Macro",
      charging: "120W Wired",
      antutuScore: 1600000,
      repairabilityScore: 8,
      gpuScore: 92
    },
    trending: true
  },
  {
    id: "16",
    name: "Honor Magic6 Pro",
    brand: "Honor",
    price: 84999,
    image: "https://picsum.photos/seed/magic6pro/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB/16GB",
      storage: "256GB/512GB/1TB",
      battery: "5600 mAh",
      display: "6.8\" LTPO OLED, 120Hz",
      camera: "50MP Main + 180MP Periscope + 50MP Ultra Wide",
      charging: "80W Wired, 66W Wireless",
      antutuScore: 1900000,
      repairabilityScore: 6,
      gpuScore: 98
    },
    trending: true
  },
  {
    id: "17",
    name: "ZTE Nubia Z60 Ultra",
    brand: "Nubia",
    price: 62999,
    image: "https://picsum.photos/seed/nubiaz60/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3",
      ram: "8GB/12GB/16GB/24GB",
      storage: "256GB/512GB/1TB",
      battery: "6000 mAh",
      display: "6.8\" AMOLED, 120Hz",
      camera: "50MP Main + 64MP Periscope + 50MP Ultra Wide",
      charging: "80W Wired",
      antutuScore: 2000000,
      repairabilityScore: 5,
      gpuScore: 99
    },
    trending: true
  },
  {
    id: "18",
    name: "Huawei Pura 70 Ultra",
    brand: "Huawei",
    price: 109999,
    image: "https://picsum.photos/seed/pura70/400/600",
    specs: { 
      processor: "Kirin 9010",
      ram: "16GB",
      storage: "512GB/1TB",
      battery: "5200 mAh",
      display: "6.8\" LTPO OLED, 120Hz",
      camera: "50MP Main (Retractable) + 50MP Telephoto + 40MP Ultra Wide",
      charging: "100W Wired, 80W Wireless",
      antutuScore: 1000000,
      repairabilityScore: 4,
      gpuScore: 70
    },
    trending: true
  },
  {
    id: "19",
    name: "Samsung Galaxy Z Fold 6",
    brand: "Samsung",
    price: 164999,
    image: "https://picsum.photos/seed/zfold6/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12GB",
      storage: "256GB/512GB/1TB",
      battery: "4400 mAh",
      display: "7.6\" Foldable LTPO AMOLED 2X, 120Hz",
      camera: "50MP Main + 10MP Telephoto + 12MP Ultra Wide",
      charging: "25W Wired, 15W Wireless",
      antutuScore: 1750000,
      repairabilityScore: 4,
      gpuScore: 98
    },
    trending: true
  },
  {
    id: "20",
    name: "Samsung Galaxy Z Flip 6",
    brand: "Samsung",
    price: 109999,
    image: "https://picsum.photos/seed/zflip6/400/600",
    specs: { 
      processor: "Snapdragon 8 Gen 3 for Galaxy",
      ram: "12GB",
      storage: "256GB/512GB",
      battery: "4000 mAh",
      display: "6.7\" Foldable LTPO AMOLED 2X, 120Hz",
      camera: "50MP Main + 12MP Ultra Wide",
      charging: "25W Wired, 15W Wireless",
      antutuScore: 1650000,
      repairabilityScore: 5,
      gpuScore: 96
    },
    trending: true
  },
  {
    id: "21",
    name: "Google Pixel 9 Pro XL",
    brand: "Google",
    price: 124999,
    image: "https://picsum.photos/seed/pixel9proxl/400/600",
    specs: { 
      processor: "Google Tensor G4",
      ram: "16GB",
      storage: "128GB/256GB/512GB/1TB",
      battery: "5060 mAh",
      display: "6.8\" LTPO OLED, 120Hz",
      camera: "50MP Main + 48MP Telephoto + 48MP Ultra Wide",
      charging: "37W Wired, 23W Wireless",
      antutuScore: 1300000,
      repairabilityScore: 8,
      gpuScore: 88
    },
    trending: true
  }
];
