export const formatDateForInput = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);

  // এটি YYYY-MM-DD ফরম্যাটে রিটার্ন করবে (যেমন: 2010-01-01)
  return date.toISOString().split("T")[0];
};
