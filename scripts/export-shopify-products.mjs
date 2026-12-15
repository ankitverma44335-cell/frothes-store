import fs from "node:fs";

const source = fs.readFileSync("app/page.tsx", "utf8");
const rows = [];
const pattern = /\{ id: "([^"]+)", name: "([^"]+)", group: "([^"]+)", detail: "([^"]+)", price: (\d+), image: (?:photo\("([^"]+)"\)|"([^"]+)"),?/g;
let match;
while ((match = pattern.exec(source))) {
  const [, id, name, group, detail, price, photoId, directImage] = match;
  const handle = `${id}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const image = photoId ? `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&q=85` : directImage;
  rows.push([handle, name, detail, "FROTHES", group, "Clothing", "FROTHES", "TRUE", "Title", "Default Title", "", "", id, "", "shopify", "0", "deny", "manual", Math.min(Number(price) + 300, 1199), "", "TRUE", "TRUE", "", image, "1", name]);
}

const headers = ["Handle", "Title", "Body (HTML)", "Vendor", "Product Category", "Type", "Tags", "Published", "Option1 Name", "Option1 Value", "Option2 Name", "Option2 Value", "Variant SKU", "Variant Grams", "Variant Inventory Tracker", "Variant Inventory Qty", "Variant Inventory Policy", "Variant Fulfillment Service", "Variant Price", "Variant Compare At Price", "Variant Requires Shipping", "Variant Taxable", "Variant Barcode", "Image Src", "Image Position", "Image Alt Text"];
const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
fs.mkdirSync("exports", { recursive: true });
fs.writeFileSync("exports/frothes-shopify-products.csv", `${csv}\n`);
console.log(`Created ${rows.length} Shopify products.`);
