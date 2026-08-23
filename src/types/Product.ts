export interface Product{
    id:number;
    title:string;
    price:number;
    description:string;
    category:string;
    image:string;// it will come UR
    rating:{
        rate:number;
        count:number;
    };
}


export interface CartItem{
    product:Product;
    quantity:number;
}