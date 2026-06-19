type ProductDetail = {
  [key: string]: string;
};

type SubProduct = {
  name: string;
  price: string;
  image: string;
  details: ProductDetail;
};

type Product = {
  title: string;
  slug: string;
  heroImage?: string;
  shortDescription?: string;
  description?: string;
  products?: SubProduct[];
};

const products: Product[] = [
  {
    title: "Sign Board",
    slug: "sign-board",
    heroImage: "/products/sign-board/banner.jpg",
    shortDescription:
      "We are a leading manufacturer of LED sign boards, display screens, totem pole sign boards, wall LED sign boards, shop front signages, and store display boards from Noida, India.",
    description:
      "We deal in high-quality LED sign boards and signage solutions including world map LED boards, LED display screens, totem pole boards, wall LED boards, shop front signage with raised letters, neon signage, road signage, acrylic signage, and customized display solutions.",
    products: [
      {
        name: "World Map LED Sign Board",
        price: "Rs. 750 / Square Feet",
        image: "/products/sign-board/world-map-led.jpg",
        details: {
          Material: "Glass",
          Language: "English",
          Color: "Black",
          LED: "Yes",
          LightingType: "LED",
          Usage: "Map Display",
          Dimension: "3 x 2 feet",
          Thickness: "1 mm",
        },
      },
      {
        name: "LED Display Screen",
        price: "Rs. 4,000 / sq ft",
        image: "/products/sign-board/led-display-screen.jpg",
        details: {
          PixelPitch: "4 mm",
          Color: "Full Color",
          Installation: "Wall Mounted",
          Shape: "Rectangle",
          Usage: "Indoor",
        },
      },
      {
        name: "Totem Pole Sign Board",
        price: "Rs. 650 / sq ft",
        image: "/products/sign-board/totem-pole.jpg",
        details: {
          Material: "Pylon",
          Voltage: "220V",
          Lighting: "LED",
          Design: "Customized",
        },
      },
      {
        name: "Wall LED Sign Board",
        price: "Rs. 175 / Inch",
        image: "/products/sign-board/wall-led.jpg",
        details: {
          Material: "Glass",
          Shape: "Round",
          Usage: "Advertisement",
        },
      },
      {
        name: "Shop Front Signage (Raised Letters)",
        price: "Rs. 600 / sq ft",
        image: "/products/sign-board/shop-front.jpg",
        details: {
          Material: "Acrylic + Aluminium",
          Lighting: "LED",
          Color: "White & Green",
          Thickness: "3 mm",
        },
      },
      {
        name: "Store Display Sign Board",
        price: "Rs. 650 / sq ft",
        image: "/products/sign-board/store-display.jpg",
        details: {
          Material: "Acrylic",
          Type: "Free Standing Unit",
          Lighting: "LED",
        },
      },
      {
        name: "Acrylic Toilet LED Sign Board",
        price: "Rs. 8 / Square Inch",
        image: "/products/sign-board/toilet.jpg",
        details: {
          Material: "Acrylic",
          Waterproof: "Yes",
          Thickness: "3 mm",
        },
      },
      {
        name: "LED Neon Signage",
        price: "Rs. 650 / sq ft",
        image: "/products/sign-board/neon.jpg",
        details: {
          BodyMaterial: "Neon",
          Shape: "Custom",
          Voltage: "240V",
        },
      },
      {
        name: "Road Signage",
        price: "Rs. 350 / sq ft",
        image: "/products/sign-board/road.jpg",
        details: {
          Material: "ACP",
          Type: "Non-Reflective",
          Usage: "Direction Board",
        },
      },
      {
        name: "3D SS Signage",
        price: "Rs. 80 / Square Inch",
        image: "/products/sign-board/ss-3d.jpg",
        details: {
          Material: "Stainless Steel",
          Grade: "3D",
          Usage: "Outdoor",
        },
      },
      {
        name: "Acrylic LED Logo Sign Board",
        price: "Rs. 666 / sq ft",
        image: "/products/sign-board/logo.jpg",
        details: {
          Material: "Acrylic",
          Shape: "Round",
          Installation: "Hanging",
        },
      },
      {
        name: "Sandwich Display 12x18",
        price: "Rs. 350 / sq ft",
        image: "/products/sign-board/sandwich.jpg",
        details: {
          Size: "12x18 inch",
          Material: "Glass",
          Usage: "Advertising",
        },
      },
      {
        name: "Acrylic LED News Studio Display",
        price: "Rs. 450 / sq ft",
        image: "/products/sign-board/news.jpg",
        details: {
          Material: "Acrylic + SS Frame",
          Usage: "Studio Display",
          Color: "White",
        },
      },
    ],
  },
  { 
  title: "Name Plate",
  slug: "name-plate",
  shortDescription:
    "Our range of products include modular aluminum name plates, name plates, hand craft house name plate and stainless steel name plate.",
  description:
    "We manufacture and supply a wide range of name plates including modular aluminum, wooden hand crafted, and stainless steel options. All products are available as per customer requirements at reasonable prices.",
  products: [
    {
      name: "Modular Aluminum Name Plates",
      price: "Rs. 5 / Square Inch",
      image: "/products/name-plate/modular-aluminum.jpg",
      details: {
        Color: "Silver",
        Thickness: "1.5mm",
        Usage: "Industrial",
        Brand: "Sensys",
        Material: "Aluminium",
        Origin: "Made in India",
      },
    },
    {
      name: "Name Plates",
      price: "Rs. 250 / Piece",
      image: "/products/name-plate/name-plate.jpg",
      details: {
        Usage: "Home",
        Color: "White",
        Material: "Aluminium",
        Shape: "Rectangular",
        Packaging: "Thermocol",
        Thickness: "0.5 mm",
      },
    },
    {
      name: "Hand Craft House Name Plate",
      price: "Rs. 10 / Square Inch",
      image: "/products/name-plate/hand-craft.jpg",
      details: {
        Usage: "Home",
        Color: "Golden",
        Material: "Wooden",
        Shape: "Rectangular",
        Style: "New",
        Weight: "250 gm",
        Origin: "Made in India",
      },
    },
    {
      name: "Stainless Steel Name Plate",
      price: "Rs. 222 / Piece",
      image: "/products/name-plate/stainless-steel.jpg",
      details: {
        MinOrder: "100 Piece",
        Usage: "Home",
        Color: "Golden",
        Mounting: "Wall Mounted",
        Design: "Customized",
        Thickness: "1mm",
        Size: "8 x 3 inch (L x W)",
        Material: "Stainless Steel",
        Pattern: "Printed",
      },
    },
  ],

   },
  
    {
  title: "Road Stud",
  slug: "road-stud",
  shortDescription:
    "Offering you a complete choice of products which include aluminium road stud, plastic median marker, abs plastic road stud and flexible median marker.",
  description:
    "We manufacture and supply high-quality road safety products including aluminium road studs, plastic median markers, ABS plastic road studs, and flexible median markers. All products are available as per customer requirements.",
  products: [
    {
      name: "Aluminium Road Stud",
      price: "Rs. 1,050 / Piece",
      image: "/products/road-stud/aluminium-road-stud.jpg",
      details: {
        Type: "Two Way Reflective",
        Material: "Aluminum",
        Shape: "Square",
        Color: "Silver",
        Usage: "Road Safety",
        Origin: "Made in India",
      },
    },
    {
      name: "Plastic Median Marker",
      price: "Rs. 125 / Piece",
      image: "/products/road-stud/plastic-median-marker.jpg",
      details: {
        Material: "Aluminium Alloy",
        Usage: "W metal beam",
        Type: "Two Way Marker, Lane Markers",
        Color: "Black",
        Shape: "Square",
        Origin: "Made in India",
      },
    },
    {
      name: "ABS Plastic Road Stud",
      price: "Rs. 65 / Piece",
      image: "/products/road-stud/abs-plastic-road-stud.jpg",
      details: {
        Type: "Two Way Reflective",
        Size: "3 X 4 inch",
        Shape: "Rectangular",
        Color: "Yellow",
        Packaging: "Box",
        Usage: "Road Safety",
        Origin: "Made in India",
      },
    },
    {
      name: "Flexible Median Marker",
      price: "Rs. 115 / Piece",
      image: "/products/road-stud/flexible-median-marker.jpg",
      details: {
        Material: "Plastic",
        Type: "Median Marker",
        Color: "Yellow Black",
        Size: "3.5 inch",
        Packaging: "Box",
        Warranty: "1 Year",
        Weight: "50 gm",
        Origin: "Made in India",
      },
    },
  ],


   },
{
  title: "ACP Sign Board",
  slug: "acp-sign-board",
  shortDescription:
    "Our product range includes a wide range of world map colored sign board, building signs, sign board and map led acrylic signage board.",
  description:
    "We manufacture and supply high-quality ACP sign boards including world map colored sign boards, building signs, standard sign boards, and map LED acrylic signage boards for advertisement, office, and outdoor usage.",
  products: [
    {
      name: "World Map Colored Sign Board",
      price: "Rs. 850 / sq ft",
      image: "/products/acp-sign-board/world-map-colored.jpg",
      details: {
        MinOrder: "100 sq ft",
        Color: "Yellow",
        BodyMaterial: "Acrylic",
        Usage: "Advertisement",
        LetterMaterial: "LED",
        LetterThickness: "3mm",
        Shape: "Rectangle",
        Origin: "Made in India",
      },
    },
    {
      name: "Building Signs",
      price: "Rs. 175 / Inch",
      image: "/products/acp-sign-board/building-signs.jpg",
      details: {
        Usage: "Office",
        Color: "Amber",
        Material: "Acrylic",
        Design: "Standard",
        Shape: "Rectangular",
        Mounting: "Wall",
        Origin: "Made in India",
      },
    },
    {
      name: "Sign Board",
      price: "Rs. 550 / Sq ft",
      image: "/products/acp-sign-board/sign-board.jpg",
      details: {
        Material: "Stainless Steel",
        Type: "Backlit Board",
        Color: "White",
        Content: "Alphabet",
        Shape: "Rectangular",
        Installation: "Wall Mounted",
        BoardType: "Outdoor",
        Folded: "Non Folded",
        RetroReflective: "Yes",
        Rustproof: "Yes",
        Origin: "Made in India",
      },
    },
    {
      name: "Map LED Acrylic Signage Board",
      price: "Rs. 650 / sq ft",
      image: "/products/acp-sign-board/map-led-acrylic.jpg",
      details: {
        MinOrder: "10 sq ft",
        LetterMaterial: "LED",
        BodyMaterial: "Acrylic",
        Usage: "Promotion",
        Color: "Blue",
        Length: "11 inch",
        Width: "11 inch",
      },
    },
  ],
},
  {
  title: "Signage Board",
  slug: "signage-board",
  shortDescription:
    "Providing you the best range of indoor/outdoor pylon/totem signage, building signage board and acrylic women toilet glow sign board with effective & timely delivery.",
  description:
    "We deal in high-quality signage boards including indoor/outdoor pylon/totem signage, building signage boards, and acrylic glow sign boards. All products are customized as per customer requirements with timely delivery.",
  products: [
    {
      name: "Indoor/Outdoor Pylon/Totem Signage",
      price: "Rs. 850 / Sq ft",
      image: "/products/signage-board/pylon-totem.jpg",
      details: {
        MinOrder: "1 Sq ft",
        Material: "Pylon",
        Usage: "Advertising",
        Design: "Customized",
        Dimension: "Customized",
        Voltage: "220V",
        Brand: "Senthings India",
        Color: "Any",
      },
    },
    {
      name: "Building Signage Board",
      price: "Rs. 850 / sq ft",
      image: "/products/signage-board/building-signage.jpg",
      details: {
        Usage: "Advertising",
        Color: "Any",
        Installation: "MS Fabrication",
        Material: "Mixed",
        Size: "Any",
        Design: "Customized",
      },
    },
    {
      name: "Acrylic Women Toilet Glow Sign Board",
      price: "Rs. 8 / Square Inch",
      image: "/products/signage-board/women-toilet-glow.jpg",
      details: {
        MinOrder: "50 Square Inch",
        Shape: "Rectangle",
        Color: "Black",
        Thickness: "6mm",
        Usage: "Outdoor",
        Material: "Acrylic",
        Lighting: "LED",
        Waterproof: "Yes",
      },
    },
  ],
},
 {
  title: "Promotional Standee",
  slug: "promotional-standee",
  shortDescription:
    "We are a leading Manufacturer of promotional display stand, promotional digital led standee and led digital display standee from Noida, India.",
  description:
    "We manufacture and supply a wide range of promotional standees including display stands, digital LED standees, and LED digital display standees for advertising and promotional usage across various industries.",
  products: [
    {
      name: "Promotional Display Stand",
      price: "Rs. 2,500 / Piece",
      image: "/products/promotional-standee/display-stand.jpg",
      details: {
        MinOrder: "1 Piece",
        Material: "Stainless Steel",
        Usage: "Advertisement",
        Color: "Grey",
        Height: "Standard / Customized",
        Size: "A0, A1, A2, A3, A4 to 4-8 ft",
        FrameMaterial: "MS/SS/Aluminium",
        Shape: "Customized",
        Origin: "Made in India",
      },
    },
    {
      name: "Promotional Digital LED Standee",
      price: "Rs. 59,000 / Piece",
      image: "/products/promotional-standee/digital-led-standee.jpg",
      details: {
        Dimension: "6 X 2 (H x W) feet",
        Frequency: "50 Hz",
        Waterproof: "Yes",
        Color: "Black",
        DisplayShape: "Rectangle",
        Usage: "Advertising",
      },
    },
    {
      name: "LED Digital Display Standee",
      price: "Rs. 38,000 / Piece",
      image: "/products/promotional-standee/led-digital-standee.jpg",
      details: {
        Usage: "Advertising",
        Type: "LED Digital Display",
      },
    },
  ],
},
 {
  title: "LED Clip On Board",
  slug: "led-clip-on-board",
  shortDescription:
    "Pioneers in the industry, we offer aluminium photo frame, aluminum clip frame, led clip on board and clip on frame from India.",
  description:
    "We manufacture and supply a wide range of clip-on frames and LED boards including aluminium photo frames, aluminum clip frames, LED clip on boards, and clip on frames for advertising and home usage.",
  products: [
    {
      name: "Aluminium Photo Frame",
      price: "Rs. 180 / sq ft",
      image: "/products/led-clip-on-board/aluminium-photo-frame.jpg",
      details: {
        Material: "Aluminium",
        Size: '12" x 8"',
        Color: "Silver",
        Usage: "Home",
        Weight: "0.45 Kg",
        Condition: "New Only",
        Origin: "Made in India",
        Features: "Customized",
      },
    },
    {
      name: "Aluminum Clip Frame",
      price: "Rs. 275 / sq ft",
      image: "/products/led-clip-on-board/aluminum-clip-frame.jpg",
      details: {
        Material: "Aluminium",
        Position: "Exterior",
        Color: "Silver",
        Dimension: "2 X 3 Feet",
        Type: "Frame",
        Usage: "Advertisement",
        Shape: "Rectangular",
        Origin: "Made in India",
      },
    },
    {
      name: "LED Clip On Board",
      price: "Rs. 275 / Sq ft",
      image: "/products/led-clip-on-board/led-clip-on-board.jpg",
      details: {
        Lighting: "Fluorescent",
        BodyMaterial: "Aluminium",
        Color: "Red",
        Shape: "Square",
        Usage: "Advertising",
        Origin: "Made in India",
      },
    },
    {
      name: "Clip On Frame",
      price: "Rs. 180 / sq ft",
      image: "/products/led-clip-on-board/clip-on-frame.jpg",
      details: {
        MinOrder: "100 sq ft",
        Material: "Aluminium",
        Color: "Anodized 16-20 micron",
        Profile: "LPL25EL 25mm front cover",
        ProductionCapacity: "1000 / per day",
        DeliveryTime: "2 days",
      },
    },
  ],
},
 {
  title: "Outdoor LED Display",
  slug: "outdoor-led-display",
  shortDescription:
    "Offering you a complete choice of products which include outdoor led screen and blockout display.",
  description:
    "We manufacture and supply high-quality outdoor LED display solutions including outdoor LED screens and blockout displays for advertisement and promotional usage.",
  products: [
    {
      name: "Outdoor LED Screen",
      price: "Rs. 4,200 / sq ft",
      image: "/products/outdoor-led-display/outdoor-led-screen.jpg",
      details: {
        PixelPitch: "6 mm",
        DisplayTechnology: "Square Matrix",
        Type: "Outdoor",
        Color: "Black",
        Usage: "Advertisement",
        Origin: "Made in India",
      },
    },
    {
      name: "Blockout Display",
      price: "Rs. 350 / sq ft",
      image: "/products/outdoor-led-display/blockout-display.jpg",
      details: {
        DisplayTechnology: "Square Matrix",
        Shape: "Rectangular",
        Usage: "Advertisement",
        Application: "Indoor",
        Design: "Plain",
        Color: "Black",
        Material: "Plastic",
        Origin: "Made in India",
      },
    },
  ],
},
  {
  title: "Industrial Washing Machine",
  slug: "industrial-washing-machine",
  shortDescription:
    "Manufacturer of a wide range of products which include laundry washing machine, heavy duty washing machine, commercial washing machine, industrial washer dryer, industrial washing machine and washer extractor.",
  description:
    "We manufacture and supply high-quality industrial washing machines including laundry washing machines, heavy duty washing machines, commercial washing machines, industrial washer dryers, and washer extractors for hotels, hospitals, laundromats, and garment processing industries.",
  products: [
    {
      name: "Laundry Washing Machine",
      price: "Rs. 1,85,000 / Piece",
      image: "/products/industrial-washing-machine/laundry-washing-machine.jpg",
      details: {
        Capacity: "10 Kg",
        Loading: "Front Loading",
        MachineType: "Washer Extractor",
        Heating: "Electric Heated",
        Automation: "Fully Automatic",
        PowerSupply: "Single Phase",
        Control: "Timer Control",
        Usage: "Garment, Industrial, Laundromat, Hospital, Hotel",
      },
    },
    {
      name: "Heavy Duty Washing Machine",
      price: "Rs. 5,50,000 / Piece",
      image: "/products/industrial-washing-machine/heavy-duty-washing-machine.jpg",
      details: {
        Capacity: "30 Kg",
        Loading: "Front Loading",
        Usage: "Hospitality, Hotel, Institutional",
        Origin: "Made in India",
      },
    },
  ],
},
 {
  title: "Display Boards",
  slug: "display-boards",
  shortDescription:
    "Offering you a complete choice of products which include ss q manager and fsu (floor standing unit).",
  description:
    "We manufacture and supply high-quality display boards including SS Q managers and FSU floor standing units. All products are made with premium materials and available as per customer requirements.",
  products: [
    {
      name: "SS Q Manager",
      price: "Rs. 1,250 / Piece",
      image: "/products/display-boards/ss-q-manager.jpg",
      details: {
        BaseDiameter: "63 mm",
        Usage: "Bank",
        Material: "Polyester",
        BeltColor: "Red",
        Finishing: "Matt",
        NumberOfPoles: "6",
        BaseMaterial: "Stainless Steel",
        Origin: "Made in India",
      },
    },
    {
      name: "FSU (Floor Standing Unit)",
      price: "Rs. 21,000 / Piece",
      image: "/products/display-boards/fsu-floor-standing-unit.jpg",
      details: {
        MinOrder: "10 Piece",
        ItemCode: "MSU_SEN62",
        Construction: "Metal with powder coat, UV Printed Blockout, LED Light",
        Wiring: "Havells wire",
        ProductionCapacity: "500 / batch",
        DeliveryTime: "4 days",
        Origin: "Made in India",
      },
    },
  ],
},
  {
  title: "Display Board",
  slug: "display-board",
  shortDescription:
    "Providing you the best range of acp display sign board with effective & timely delivery.",
  description:
    "We manufacture and supply high-quality ACP display sign boards for advertising and navigational purposes with effective and timely delivery.",
  products: [
    {
      name: "ACP Display Sign Board",
      price: "Rs. 700 / Square Feet",
      image: "/products/display-board/acp-display-sign-board.jpg",
      details: {
        MinOrder: "100 Square Feet",
        Waterproof: "Yes",
        Voltage: "220 V",
        Material: "ACP",
        Color: "Gray (Base Color)",
        Usage: "Advertising",
        Origin: "Made in India",
      },
    },
  ],
},  
 {
  title: "Welcome Board",
  slug: "welcome-board",
  shortDescription:
    "Offering you a complete choice of products which include welcome display boards.",
  description:
    "We deal in best quality SS/Brass welcome display boards on reasonable price. We believe in quality so our team completely focuses on that.",
  products: [
    {
      name: "Welcome Display Boards",
      price: "Rs. 6,500 / Piece",
      image: "/products/welcome-board/welcome-display-boards.jpg",
      details: {
        MinOrder: "10 Piece",
        Color: "Red",
        Usage: "Office",
        BoardMaterial: "Brass",
        BoardSize: "SS",
        Design: "Rectangular",
        Features: "Welcome Display Board",
      },
    },
  ],
},
 {
  title: "Braille Signage",
  slug: "braille-signage",
  shortDescription:
    "We are a leading Manufacturer of braille and tactile signs from Noida, India.",
  description:
    "We manufacture and supply high-quality braille and tactile signs made from acrylic, stainless steel, and aluminium. All products are customized as per customer requirements with timely delivery.",
  products: [
    {
      name: "Braille And Tactile Signs",
      price: "Rs. 8.5 / Square Inch",
      image: "/products/braille-signage/braille-tactile-signs.jpg",
      details: {
        Design: "Customized",
        Color: "Any",
        Dimension: "Any",
        Material: "Acrylic/SS/Aluminium",
        LetterThickness: "6mm",
        Origin: "Made in India",
      },
    },
  ],
},
  {
  title: "Guard Rail Reflectors",
  slug: "guard-rail-reflectors",
  shortDescription:
    "Pioneers in the industry, we offer guard rail reflectors from India.",
  description:
    "We manufacture and supply high-quality guard rail reflectors made from aluminium. All products are available as per customer requirements with timely delivery.",
  products: [
    {
      name: "Guard Rail Reflectors",
      price: "Rs. 95 / Piece",
      image: "/products/guard-rail-reflectors/guard-rail-reflectors.jpg",
      details: {
        Material: "Aluminum",
        Color: "White",
        Origin: "Made in India",
        Shape: "Morth",
        Weight: "120 Gram",
        Position: "Exterior",
        Dimension: "IRC",
      },
    },
  ],
},
  {
  title: "Wooden Photo Frame",
  slug: "wooden-photo-frame",
  shortDescription:
    "We are a leading Manufacturer of wooden photo frame from Noida, India.",
  description:
    "We manufacture and supply high-quality wooden photo frames for decoration purposes. All products are available as per customer requirements at reasonable prices.",
  products: [
    {
      name: "Wooden Photo Frame",
      price: "Rs. 1,000 / Piece",
      image: "/products/wooden-photo-frame/wooden-photo-frame.jpg",
      details: {
        MinOrder: "10 Piece",
        Material: "Wooden",
        Size: "3 x 1.5 (L x W) feet",
        Usage: "Decoration",
        Color: "Brown",
        Shape: "Rectangle",
        Thickness: "6mm",
      },
    },
  ],
},
 {
  title: "Lanyard Printing Service",
  slug: "lanyard-printing-service",
  shortDescription:
    "Providing you the best range of id card lanyard printing services with effective & timely delivery.",
  description:
    "We deal in best quality ID card lanyard printing services on reasonable price. We believe in quality so our team completely focuses on that. Services available pan India as per customer requirements.",
  products: [
    {
      name: "Id Card Lanyard Printing Services",
      price: "Rs. 22 / Piece",
      image: "/products/lanyard-printing-service/id-card-lanyard.jpg",
      details: {
        Color: "As per demand",
        Material: "Acrylic",
        Location: "Pan India",
        Design: "Image Printing",
        FabricType: "Lanyard Printing",
        Size: "As per requirement",
      },
    },
  ],
},
  {
  title: "Pharmaceutical Gifts",
  slug: "pharmaceutical-gifts",
  shortDescription:
    "Offering you a complete choice of products which include acrylic studio led table.",
  description:
    "We manufacture and supply high-quality acrylic studio LED tables for outdoor and promotional usage. All products are available as per customer requirements with timely delivery.",
  products: [
    {
      name: "Acrylic Studio LED Table",
      price: "Rs. 666 / Sq ft",
      image: "/products/pharmaceutical-gifts/acrylic-studio-led-table.jpg",
      details: {
        MinOrder: "100 Sq ft",
        BodyMaterial: "Acrylic",
        TableTop: "Acrylic",
        Usage: "Outdoor",
        LetterMaterial: "LED",
        Storage: "With Storage",
        Shape: "Rectangular",
        Color: "Red",
        Thickness: "4mm",
      },
    },
  ],
},
  {
  title: "MS Structural Fabrication Service",
  slug: "ms-structural-fabrication-service",
  shortDescription:
    "Prominent & Leading Manufacturer from Noida, we offer ms structure fabrication.",
  description:
    "We manufacture and supply high-quality MS structure fabrication services for industrial usage across pan India. All services are available onsite as per customer requirements.",
  products: [
    {
      name: "MS Structure Fabrication",
      price: "Rs. 120 / Kg",
      image: "/products/ms-structural-fabrication-service/ms-structure-fabrication.jpg",
      details: {
        Material: "Mild Steel",
        StructureType: "Beam",
        Industry: "Industrial",
        Location: "Pan India",
        Usage: "Structure Fabrication",
        ServiceMode: "Onsite",
        BuildType: "MS Structure",
      },
    },
  ],
},
  {
  title: "LED Solar Blinker",
  slug: "led-solar-blinker",
  shortDescription:
    "We are a leading Manufacturer of led solar blinker from Noida, India.",
  description:
    "We manufacture and supply high-quality LED solar blinkers for road safety usage. All products are available as per customer requirements with timely delivery.",
  products: [
    {
      name: "LED Solar Blinker",
      price: "Rs. 10,500 / Piece",
      image: "/products/led-solar-blinker/led-solar-blinker.jpg",
      details: {
        AspectDiameter: "200 mm",
        Usage: "Road",
        Color: "Amber",
        Material: "Plastic",
        Type: "Light",
        Origin: "Made in India",
      },
    },
  ],
},
 {
  title: "Digital Standee",
  slug: "digital-standee",
  shortDescription:
    "Leading Manufacturer of digital standee from Noida.",
  description:
    "We deal in best quality advertising digital standees on reasonable price. We believe in quality so our team completely focuses on that.",
  products: [
    {
      name: "Digital Standee",
      price: "Rs. 25,000 / Piece",
      image: "/products/digital-standee/digital-standee.jpg",
      details: {
        Resolution: "1920x1080 (1080p)",
        Dimension: "6 X 2 (H x W) feet",
        Brightness: "1400 cd/m2",
        DisplayShape: "Rectangle",
        Color: "Black",
        BodyMaterial: "Acrylic",
        Waterproof: "Yes",
        LightingColor: "Blue",
        Frequency: "60 Hz",
        PixelPitch: "LCD",
        ScreenSize: "43 inch",
      },
    },
  ],
},
  {
  title: "Interactive Display",
  slug: "interactive-display",
  shortDescription:
    "Leading Manufacturer of store display interactive from Noida.",
  description:
    "We deal in best quality store display interactive solutions on reasonable price. We believe in quality so our team completely focuses on that.",
  products: [
    {
      name: "Store Display Interactive",
      price: "Rs. 60,000 / Piece",
      image: "/products/interactive-display/store-display-interactive.jpg",
      details: {
        Lighting: "LED",
        SignBoardType: "2D Board",
        LetterType: "Acrylic",
        Usage: "Indoor",
        Installation: "Wall Mounted, Hanging",
        BoardType: "Indoor",
        PowerSource: "12VDC",
        Size: "10 x 6 (L x W) feet",
      },
    },
  ],
},
  {
  title: "Stainless Steel Products",
  slug: "stainless-steel-products",
  shortDescription:
    "Offering you a complete choice of products which include ss material products.",
  description:
    "We manufacture and supply any type of SS products for business promotion and branding. All products are available as per customer requirements at reasonable prices.",
  products: [
    {
      name: "SS Material Products",
      price: "Rs. 5 / Square Inch",
      image: "/products/stainless-steel-products/ss-material-products.jpg",
      details: {
        Usage: "Office",
        Color: "Silver",
        NamePlateMaterial: "Aluminium",
        RawMaterial: "Stainless Steel",
        Shape: "Rectangular",
        Origin: "Made in India",
      },
    },
  ],
},
 {
  title: "Army Badges",
  slug: "army-badges",
  shortDescription:
    "Our product range includes a wide range of corporate name badge.",
  description:
    "We deal in best quality corporate name badges on reasonable price. We believe in quality so our team completely focuses on that.",
  products: [
    {
      name: "Corporate Name Badge",
      price: "Rs. 50 / Piece",
      image: "/products/army-badges/corporate-name-badge.jpg",
      details: {
        MinOrder: "10 Piece",
        Usage: "Army",
        Design: "Plain",
        Material: "Brass",
        Color: "Golden",
        Pattern: "Printed",
        Size: "1 x 4 (L x W) inch",
        Thickness: "2mm",
        Shape: "Rectangular",
      },
    },
  ],
},
  {
  title: "Hotel Laundry Service",
  slug: "hotel-laundry-service",
  shortDescription:
    "We are a leading Manufacturer of laundry services from Noida, India.",
  description:
    "We provide high-quality hotel laundry services from Noida. Our services are available as per customer requirements with timely delivery across pan India.",
  products: [],
},
];

export default products;