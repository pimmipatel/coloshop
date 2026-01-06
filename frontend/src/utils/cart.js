export const getCartKey = (user) => {
  if (!user || !user.id) return 'cart_guest';
  return `cart_${user.id}`;
};

export const readCart = (user) => {
  const key = getCartKey(user);
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    localStorage.removeItem(key);
    return [];
  }
};

export const writeCart = (user, items) => {
  const key = getCartKey(user);
  localStorage.setItem(key, JSON.stringify(items));
};

export const clearCartForUser = (user) => {
  const key = getCartKey(user);
  localStorage.removeItem(key);
};
