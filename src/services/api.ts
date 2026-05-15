export const authAPI = {
  login: (email: string, password: string) =>
    Promise.resolve({
      data: {
        token: "fake-jwt-token-12345",
        user: { id: 1, name: "Methnima", email, role: "USER" as const }
      }
    }),

  signup: (data: any) =>
    Promise.resolve({ data: { message: "Account created successfully" } }),
};

export const foodAPI = {
  getAll: () => Promise.resolve({
    data: [
      { 
        id: 1, 
        name: "Margherita Pizza", 
        description: "Classic cheese pizza with fresh basil", 
        price: 249, 
        category: "Pizza", 
        image: "https://picsum.photos/id/20/300/200", 
        rating: 4.5 
      },
      { 
        id: 2, 
        name: "Butter Chicken", 
        description: "Creamy chicken curry with naan", 
        price: 320, 
        category: "Main Course", 
        image: "https://picsum.photos/id/292/300/200", 
        rating: 4.8 
      },
      { 
        id: 3, 
        name: "Veg Biryani", 
        description: "Fragrant rice with vegetables and spices", 
        price: 220, 
        category: "Biryani", 
        image: "https://picsum.photos/id/431/300/200", 
        rating: 4.3 
      },
      { 
        id: 4, 
        name: "Cheese Burger", 
        description: "Juicy beef burger with cheese", 
        price: 180, 
        category: "Fast Food", 
        image: "https://picsum.photos/id/1080/300/200", 
        rating: 4.6 
      },
    ]
  })
};