
type Category = {
    id: string;
    name: string;
    name_ar: string;
    image: string;
    niche_id: number;
    productTypes: ProductTypeResult;
}


type Niche = {
    id: number;
    name: string;
    name_ar: string;
    image: string;
    categories: CategoryResult;
}


type ProductTypeResult = {
    productTypes: ProductType[];
    totalProductTypes: number;
}

type BrandResult = {
    brands: Brand[];
    totalBrands: number;
}


type CategoryResult = {
    categories: Category[];
    totalCategories: number;
}

type NicheResult = {
    niches: Niche[];
    totalNiches: number;
}
type ProductType = {
    id: string;
    name: string;
    name_ar: string;
    category_id: string;
    category: Category;
    products: ProductTemplateResult;
}



type ProductResult = {
    products: Product[];
    totalProducts: number;
}



type VariantResult = {
    variants: Variant[];
    totalVariants: number;
}

type Brand = {
    id: string;
    name: string;
    image: string;
    totalProducts: number
}


type Partner = {
    id: string;
    user: {
        id: string;
        email: string;
    }
    companyName: string;
    niches: PartnerNiche[]
}

type PartnerData = {
    id: string;
    user: {
        id: string;
        email: string;
    }
    companyName: string;
    niches: string[]
}
type PartnerNiche = {
    id: string;
    partnerId: string;
    niche_id: string;
    niche: Niche
}
type Driver = {
    id: string;
    user: {
        id: string;
        email: string;
    }
    firstname: string;
    lastname: string;
}

type PartnerResult = {
    partners: Partner[]
    totalPartners: number
}

type DriverResult = {
    drivers: Driver[]
    totalDrivers: number
}



type AuthPayload = {
    accessToken: string;
    refreshToken: string;
    tokenId: string;
    accessTokenExpires: Date;
    user: AdminUser;
};

type User = {
    id: number;
    email: string;
    password: string;
    partner?: Partner
    driver?: Driver
}


type AdminUser = {
    id: number;
    email: string;
    password: string;
    admin: Admin;
}

type Admin = {
    firstname: string;
    lastname: string;
    birthday: string;
    city: number;
}

type Partner = {
    id: number;
    companyName: string;
    online: boolean;
    avatar?: string;
    longitude: number;
    latitude: number;
    address?: string;
}

type LoginPayload = {
    email: string;
    password: string
}

type Profile = {
    id: number;
    firstname: string;
    lastname: string;
    fullname: string;
    birthday: string;
    city: number;
    email: string;
}


type Client = {
    id: number;
    firstname: string;
    lastname: string;
    avatar: string;
    user: {
        id: number;
        email: string;
        phone: phone;
    }
}













type Variant = {
    id: number
    images: ProductImage[]
    image: string
    name: string
    productId: number
    sku: string
    tags: Tag[]
}

type Tag = {
    id: number
    value: string
    variantId: number
}



// type Product = {
//     id: string;
//     name: string;
//     price: number;
//     image: string;
//     available: boolean;
//     product_type_id: string;
//     brand_id: string
// }


type ProductTemplate = {
    id: string;
    name: string;
    description: string;
    product_type_id: number;
    brand_id: number;
    images: ProductImage[];
    variants: Variant[];
}



type ProductTemplateInput = {
    id: string;
    name: string;
    description: string;
    product_type_id: number;
    brand_id: number;
    images: String[];
}

type ProductImage = {
    id: string;
    url: string;
    altText: string;
    variantId: number;
    product_template_id: number;
}


type VariantInput = {
    id: number
    images: string[]
    name: string
    sku: string
}

type ProductTemplateResult = {
    productTemplates: ProductTemplate[];
    totalProductTemplates: number;
}

type VariantInputForm = {
    tags: string[]
}



enum PricingName {
    "APP_TAX",
    "NORMAL_DELIVERY_TAX",
    "GROUP_DELIVERY_TAX",
    "STORE_TAX",
    "PICKUP_TAX",
}


type Schedule = {
    id: number
    time: string
}



type Pricing = {
    id: number
    name: string
    price: number
}


