export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  imageUrl: string;
  blogSearchUrl: string;
}

export const recipes: Recipe[] = [
  {
    id: "1",
    name: "김치볶음밥",
    ingredients: ["김치", "쌀", "계란", "양파", "돼지고기", "스팸", "참기름"],
    imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=김치볶음밥+레시피+블로그"
  },
  {
    id: "2",
    name: "된장찌개",
    ingredients: ["된장", "두부", "만능육수", "애호박", "감자", "양파", "대파", "고추"],
    imageUrl: "https://images.unsplash.com/photo-1628155250495-263a2a498509?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=된장찌개+레시피+블로그"
  },
  {
    id: "3",
    name: "알리오 올리오",
    ingredients: ["파스타면", "마늘", "올리브유", "소금", "페페론치노", "치즈"],
    imageUrl: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=알리오올리오+레시피+블로그"
  },
  {
    id: "4",
    name: "계란말이",
    ingredients: ["계란", "대파", "당근", "소금", "양파"],
    imageUrl: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=계란말이+레시피+블로그"
  },
  {
    id: "5",
    name: "부대찌개",
    ingredients: ["햄", "소시지", "스팸", "김치", "두부", "대파", "고추장", "라면사리", "어묵"],
    imageUrl: "https://images.unsplash.com/photo-1632778149975-4351d13f738d?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=부대찌개+레시피+블로그"
  },
  {
    id: "6",
    name: "감자전",
    ingredients: ["감자", "소금", "밀가루"],
    imageUrl: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=감자전+레시피+블로그"
  },
  {
    id: "7",
    name: "떡볶이",
    ingredients: ["떡볶이떡", "고추장", "설탕", "마늘", "대파", "어묵", "계란"],
    imageUrl: "https://images.unsplash.com/photo-1620053919958-54b05a761e27?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=떡볶이+레시피+블로그"
  },
  {
    id: "8",
    name: "오징어 볶음",
    ingredients: ["오징어", "양파", "당근", "대파", "고추장", "설탕", "간장", "마늘"],
    imageUrl: "https://images.unsplash.com/photo-1630175860333-5131bda75071?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=오징어볶음+레시피+블로그"
  },
  {
    id: "9",
    name: "떡만두국",
    ingredients: ["냉동만두", "떡국떡", "사골육수", "계란", "대파", "마늘", "김"],
    imageUrl: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=떡만두국+레시피+블로그"
  },
  {
    id: "10",
    name: "비빔만두",
    ingredients: ["냉동만두", "양배추", "고추장", "설탕", "식초", "참기름", "깨"],
    imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=300&h=200&auto=format&fit=crop",
    blogSearchUrl: "https://www.google.com/search?q=비빔만두+레시피+블로그"
  }
];
