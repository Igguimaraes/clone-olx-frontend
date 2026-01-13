export const formatPrice = (value) => {
  value = value.replace(/\D/g, "");

  const number = Number(value) / 100;

  return number.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};
