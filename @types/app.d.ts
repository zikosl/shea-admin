
type Category = {
    id: string;
    name: string;
    name_ar: string;
    productTypes: ProductTypeResult;
}

type ProductTypeResult = {
    productTypes: ProductType[];
    totalProductTypes: number;
}

type ProductType = {
    id: string;
    name: string;
    name_ar: string;
    category_id: string;
    category: Category;
    products: ProductResult;
}

type ProductResult = {
    products: Product[];
    totalProducts: number;
}
type Brand = {
    id: string;
    name: string;
    image: string;
}



type Product = {
    id: string;
    name: string;
    price: string;
    image: string;
    available: boolean;
    product_type_id: string;
    brand_id: string
}


type AuthPayload = {
    accessToken: string;
    refreshToken: string;
    tokenId: string;
    accessTokenExpires: Date;
    user: User;
};

type User = {
    id: number;
    email: string;
    password: string;
    partner: Partner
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
    companyName: string;
    online: boolean;
    avatar?: string;
    userId: number;
    email: string;
    longitude: number;
    latitude: number;
    address?: string;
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


