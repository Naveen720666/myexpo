import { ImageSourcePropType } from "react-native";
// utils.ts (you can also keep inside Proud.ts if you want)
function getRandomPrice(): string {
    const value = Math.floor(Math.random() * (1500 - 200) + 200); // ₹200 - ₹1500
    return `₹${value}`;
}

function getRandomRating(): number {
    return parseFloat((Math.random() * (5 - 3) + 3).toFixed(1)); // Between 3.0 and 5.0
}

function getRandomDistance(): string {
    const value = Math.floor(Math.random() * (3000 - 100) + 100); // 100m - 3000m
    return `${value} m`;
}


// ---------- Type Definitions ----------
export interface Category {
    id: string;
    name: string;
    image: ImageSourcePropType;
}

export interface Offer {
    id: string;
    title: string;
    image: ImageSourcePropType;
}

export interface Cosmetic {
    id: string;
    title: string;
    price: string;
    rating: number;
    distance: string; // Can also store as number if needed
    image: ImageSourcePropType;
}

export interface UserTestimonial {
    id: string;
    name: string;
    review: string;
    image: ImageSourcePropType;
    profession?: string; // Optional if not every testimonial has it

}

// ---------- Categories ----------
export const categories: Category[] = [
    { id: "1", name: "Bata", image: require("../../assets/images/1.png") },
    { id: "2", name: "Liberty", image: require("../../assets/images/2.png") },
    { id: "3", name: "Woodland", image: require("../../assets/images/3.png") },
    { id: "4", name: "Readchief", image: require("../../assets/images/6.png") },
];

// ---------- Special Offers ----------
export const offers: Offer[] = [
    { id: "1", title: "Flat 50% OFF", image: require("../../assets/images/1.png") },
    { id: "2", title: "Buy 1 Get 1", image: require("../../assets/images/2.png") },
];

// ---------- Cosmetics (Products) ----------
export const cosmetics: Cosmetic[] = [
    { id: "1", title: "Bata", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/1.png") },
    { id: "2", title: "woodland", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/2.png") },
    { id: "4", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/3.png") },
    { id: "5", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/5.png") },
    { id: "6", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/6.png") },
    { id: "7", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/1.png") },
    { id: "8", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/2.png") },
    { id: "9", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/6.png") },
    { id: "10", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/2.png") },
    { id: "11", title: "Sport shoes", price: getRandomPrice(), rating: getRandomRating(), distance: getRandomDistance(), image: require("../../assets/images/2.png") },
];

// ---------- Banners ----------`
export const banners: ImageSourcePropType[] = [
    require("../../assets/images/banner.png"),
    require("../../assets/images/banner.png"),
    require("../../assets/images/banner.png"),
];

// ---------- Chips (Filters/Tags) ----------
export const chips: string[] = ["Trending", "Popular", "New Arrivals", "Best Deals"];
 
// ---------- User Testimonials ----------Ananya
export const usersay: UserTestimonial[] = [
    { id: "1", name: "Shri krishan", review: "Great quality and fast delivery!", image: require("../../assets/images/1.png") },
    { id: "2", name: "Naveen", review: "Products are authentic and affordable.", image: require("../../assets/images/6.png") },
];
// export const produc1ts = [
//     { id: "1", name: "Bata Shoe", category: "Bata", price: "₹499", rating: "4.5", image: require("../../assets/images/1.png") },
//     { id: "2", name: "Woodland ", category: "Woodland", price: "₹799", rating: "4.0", image: require("../../assets/images/2.png") },
//     { id: "3", name: "Liberty ", category: "Liberty", price: "₹289", rating: "3.8", image: require("../../assets/images/3.png") },
//     { id: "4", name: "Redhief", category: "ReadChief", price: "₹299", rating: "4.2", image: require("../../assets/images/4.png") },
//     { id: "9", name: "Bata Shoe2" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "2", name: "Bata Shoe3" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
//     { id: "3", name: "Bata Shoe4" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },
//     { id: "4", name: "Bata Shoe6" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/4.png") },
//     { id: "5", name: "Bata Shoe5" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/5.png") },
//     { id: "6", name: "Bata Shoe7" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/6.png") },
//     { id: "7", name: "Bata Shoe8" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "8", name: "Bata Shoe9" , category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },

  

//     { id: "2", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "3", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
//     { id: "4", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },
//     { id: "5", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/4.png") },
//     { id: "6", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/5.png") },
//     { id: "7", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/6.png") },
//     { id: "8", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
//     { id: "9", name: "Woodland" , category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },

//     { id: "2", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "3", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
//     { id: "4", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },
//     { id: "5", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/4.png") },
//     { id: "6", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/5.png") },
//     { id: "7", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/6.png") },
//     { id: "8", name: "Liberty", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },

//     { id: "2", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "3", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
//     { id: "4", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },
//     { id: "5", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/4.png") },
//     { id: "6", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/5.png") },
//     { id: "7", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/6.png") },
//     { id: "8", name: "Redchief" , category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
  
// ];

export const products = [
  { id: "p1", name: "Bata Shoe", category: "Bata", price: "₹499", rating: "4.5", image: require("../../assets/images/1.png") },
  { id: "p2", name: "Woodland", category: "Woodland", price: "₹799", rating: "4.0", image: require("../../assets/images/2.png") },
  { id: "p3", name: "Liberty", category: "Liberty", price: "₹289", rating: "3.8", image: require("../../assets/images/3.png") },
  { id: "p4", name: "Redchief", category: "ReadChief", price: "₹299", rating: "4.2", image: require("../../assets/images/4.png") },
  { id: "p5", name: "Bata Shoe2", category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
  { id: "p6", name: "Bata Shoe3", category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
  { id: "p7", name: "Bata Shoe4", category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/3.png") },
  { id: "p8", name: "Bata Shoe5", category: "Bata", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/4.png") },
  { id: "p9", name: "Woodland 2", category: "Woodland", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/5.png") },
  { id: "p10", name: "Liberty 2", category: "Liberty", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/6.png") },
  { id: "p11", name: "Redchief 2", category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/1.png") },
  { id: "p12", name: "Redchief 3", category: "ReadChief", price: getRandomPrice(), rating: getRandomRating(), image: require("../../assets/images/2.png") },
  // Add more products here with unique IDs...
];

