const catalog = require('../../../shared/buddy-catalog.cjs');

// Browser values select known IDs, never supply facts or authorize an order.
function showroomContext(hint, interest) {
  const category = catalog.categories.includes(hint?.category) ? hint.category : catalog.categoryFor(interest);
  const products = catalog.products(category);
  const featured = products.find(product => product.id === hint?.productId);
  const facts = JSON.stringify({category, featuredProduct:featured?.name || null,
    products:products.map(({id,name,description,specs,features,demoPrice,availability}) => ({id,name,description,specs,features,demoPrice,availability}))});
  return `[BUDDY SHOWROOM — verified demo catalog]\n${facts}\nDiscuss only these product facts. Do not infer leather from an image or promise a delivery date. Prices are demo examples, not quotes or live stock. The featured item is what the customer is viewing, not a purchase or agreement. Mention exact product names to show the matching tile.`.slice(0,4000);
}
// A request for leather must never turn a fabric comparison into a match.
function sectionalComparison(text, hint) {
  if (!hint || !/\bleather\b/i.test(text) || !/\bsectionals?\b/i.test(text)) return '';
  const item = catalog.products('Living Room Furniture').find(p => p.id === 'living-sectional');
  if (!item || !item.features.some(f => /\bfabric\b/i.test(f))) return '';
  return 'I can’t confirm a leather sectional in this demo catalog. For comparison, the ' +
    item.name + ' lists ' + item.features.find(f => /\bfabric\b/i.test(f)).toLowerCase() +
    '. Your store can check leather options and delivery.';
}
module.exports = {showroomContext, sectionalComparison};
