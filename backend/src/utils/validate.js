// One place for all input rules, shared by create and update.
function parseId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isText(value, min, max) {
  if (typeof value !== "string") return false;
  const length = value.trim().length;
  return length >= min && length <= max;
}

function isImageUrl(value) {
  if (value === "") return true; // the image is optional
  if (typeof value !== "string" || value.length > 500) return false;
  return (
    /^https?:\/\/\S+$/i.test(value) ||
    /^\/(images|uploads)\/[\w.-]+$/.test(value)
  );
}

function validateProduct(body = {}) {
  const { name, description, price, stock, categoryId } = body;
  const imageUrl = body.imageUrl ?? "";
  const errors = [];

  if (!isText(name, 2, 150)) errors.push("Name must be 2-150 characters.");
  if (!isText(description, 1, 2000)) {
    errors.push("Description must be 1-2000 characters.");
  }
  // typeof check: Number("") and Number(null) would silently become 0.
  if (
    typeof price !== "number" ||
    !(price >= 0 && price <= 99999999.99) ||
    Math.abs(price * 100 - Math.round(price * 100)) > 1e-6
  ) {
    errors.push("Price must be 0 or more, with at most 2 decimals.");
  }
  if (!Number.isInteger(stock) || stock < 0 || stock > 1000000) {
    errors.push("Stock must be a whole number from 0 to 1,000,000.");
  }
  if (!Number.isInteger(categoryId) || categoryId < 1) {
    errors.push("Please choose a category.");
  }
  if (!isImageUrl(imageUrl)) {
    errors.push("Choose a valid image.");
  }

  if (errors.length > 0) return { error: errors.join(" ") };

  return {
    // Same order as the columns in the INSERT and UPDATE queries.
    values: [
      categoryId,
      name.trim(),
      description.trim(),
      price,
      stock,
      imageUrl,
      body.isFeatured === true,
    ],
  };
}

module.exports = { parseId, isText, validateProduct };