(() => {
  const panel = document.getElementById('buddyShowroom');
  const cards = document.getElementById('buddyProductCards');
  const detail = document.getElementById('buddyProductDetail');
  const categorySelect = document.getElementById('buddyCategory');
  const picker = document.getElementById('buddyFeatured');
  const notice = document.getElementById('buddyShowroomNotice');
  let state = {products:[]}, callbacks = {}, openedId = '', featuredId = '';
  function node(tag, text, className) {
    const el=document.createElement(tag);
    if(text)el.textContent=text;
    if(className)el.className=className;
    return el;
  }
  function image(product) {
    const img=node('img');
    // Accept only the exact uploaded couch asset or repository-owned demo visuals.
    img.src=product.image?.src==='/buddys/images/couch.PNG'?product.image.src:/^\/buddys\/images\/showroom\/[a-z0-9-]+\.(?:svg|png|webp|jpg)$/.test(product.image?.src || '')?product.image.src:'/buddys/images/showroom/sofa.svg';
    img.loading='lazy';img.decoding='async';
    img.addEventListener('error',()=>{img.src=/^\/buddys\/images\/showroom\/[a-z-]+\.svg$/.test(product.image?.fallback||'')?product.image.fallback:'/buddys/images/showroom/sofa.svg';},{once:true});
    img.alt=product.image?.alt || 'Product category illustration';
    img.width=480;img.height=300;
    return img;
  }
  function button(label,action,className='showroom-button') {
    const b=node('button',label,className);b.type='button';b.addEventListener('click',action);return b;
  }
  function select(product,index) {
    return button(state.canSelect?'Select & prepare agreement':'Add your preferences to select',()=>{
      if(state.canSelect)callbacks.onSelect?.(index);
      else callbacks.onLead?.(product.category);
    },'showroom-button primary');
  }
  function open(product,index) {
    openedId=product.id;
    detail.replaceChildren();detail.hidden=false;
    const back=button('Back to featured product',()=>{detail.hidden=true;openedId='';cards.hidden=false;cards.querySelector('button')?.focus();});
    const title=node('h3',product.name);title.tabIndex=-1;
    const specs=node('dl',null,'showroom-specs');
    for(const spec of product.specs || [])specs.append(node('dt',spec.label),node('dd',spec.value));
    const controls=node('div',null,'showroom-detail-controls');
    const store=node('a','Confirm details with your store','showroom-store-link');
    store.href='https://www.buddyrents.com/store-locator';store.target='_blank';store.rel='noopener noreferrer';
    controls.append(store);
    if(product.productUrl){
      try {
        const url=new URL(product.productUrl);
        if(url.protocol==='https:' && ['www.buddyrents.com','buddyrents.com'].includes(url.hostname)){
          const link=node('a',"View product on Buddy's website",'showroom-store-link');
          link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';controls.append(link);
        }
      }catch{}
    }
    if(!state.locked)controls.append(select(product,index));
    detail.append(back,image(product),node('span',product.image?.kind==='product'?'Demo product image':'Representative product photo · not the exact demo model','showroom-caption'),title,
      product.demoPrice?node('div',product.demoPrice+' · demo weekly estimate','showroom-price'):node('span'),
      node('p',product.description),specs,node('p',product.availability,'showroom-availability'),
      node('p','Dimensions, finish, pricing and payment terms: confirm with your store.','showroom-availability'),controls);
    cards.hidden=true;
    title.focus();
    callbacks.onEvent?.('product.opened',product);
    callbacks.onPresent?.(product);
  }
  function feature(product) {
    if (!product || state.locked || state.busy) return;
    featuredId = product.id;
    render(state, callbacks);
    callbacks.onPresent?.(product);
  }
  function render(next,handlers) {
    state=next;callbacks=handlers;panel.hidden=false;
    categorySelect.replaceChildren();
    categorySelect.append(node('option','Choose a category'));
    categorySelect.children[0].value='';
    for(const category of next.categories || []){const option=node('option',category);option.value=category;categorySelect.append(option);}
    categorySelect.value=next.category || '';categorySelect.disabled=Boolean(next.locked || next.busy);
    notice.textContent=next.locked?'Your selected order is saved. Ask your store about changes.':next.canSelect?'Compare two options, then select an item to prepare your demo agreement.':'Explore the showroom. Add your preferences when you are ready to select.';
    cards.replaceChildren();cards.hidden=false;detail.replaceChildren();detail.hidden=true;openedId='';
    if(!next.products?.length)cards.append(node('p','Choose a category to explore two demo options.','showroom-empty'));
    const products=next.products || [];
    const gallery=panel.closest('[data-format="showroom"]');
    const featured=products.find(p=>p.name===next.selectedProduct)||products.find(p=>p.id===featuredId)||products.find(p=>p.id==='living-sectional')||products[0];
    featuredId=featured?.id || '';
    picker.hidden = !gallery || !products.length;
    picker.replaceChildren(...products.map(product => new Option(product.name, product.id)));
    picker.value = featuredId;
    picker.disabled = Boolean(next.locked || next.busy);
    if (gallery && !next.locked) notice.textContent = 'Choose an item to compare. Your store can confirm availability.';
    if (gallery && products.length) panel.scrollTop = 0;
    for(const [index,product] of products.entries()){
      if(product.id!==featuredId)continue;
      const card=node('article',null,'showroom-product');card.dataset.productId=product.id;card.dataset.option=String(index);
      const badge=node('span',next.selectedProduct===product.name?'YOUR SELECTION':`OPTION ${index+1}`,'showroom-option');
      card.append(image(product),badge,node('h3',product.name));
      if(product.demoPrice){const price=node('div',product.demoPrice,'showroom-price');price.append(node('small','Demo weekly estimate · confirm with your store'));card.append(price);}
      const features=node('ul',null,'showroom-features');
      for(const feature of product.features || (product.specs || []).map(spec=>spec.label+': '+spec.value))features.append(node('li',feature));
      card.append(features,node('span',product.image?.kind==='product'?'Demo product · confirm model and terms':'Representative photo · exact demo model differs','showroom-caption'),button('View details',()=>open(product,index)));
      if(!next.locked)card.append(select(product,index));
      if(products.length>1&&!next.locked)card.append(button('See another example',()=>{
        feature(products[(index+1)%products.length]);
        cards.querySelector('article button:last-child')?.focus({preventScroll:true});
      }));
      cards.append(card);
      callbacks.onEvent?.('product.shown',product);
      const help=node('section',null,'showroom-quick-help');help.append(node('h3','Quick Help'));
      for(const [icon,label,question] of [['♧','Delivery Information','How does delivery work for '+product.name+'?'],['▤','Financing Options','What payment options are available for '+product.name+'?'],['?','Ask Another Question','I have another question about '+product.name+'.']]){
        const b=button(icon+'  '+label,()=>window.dispatchEvent(new CustomEvent('buddy:help-requested',{detail:{question}})));help.append(b);
      }
      const store=node('a','⌖  Find a Store Near You');store.href='https://www.buddyrents.com/store-locator';store.target='_blank';store.rel='noopener noreferrer';help.append(store);cards.append(help);
    }
  }
  picker.addEventListener('change', () => feature(state.products.find(p => p.id === picker.value)));
  categorySelect.addEventListener('change',()=>{if(categorySelect.value)callbacks.onCategory?.(categorySelect.value);});
  window.BuddyShowroom={render,refresh(){render(state,callbacks);},context(){return panel.getClientRects().length ? {category:state.category,productId:featuredId} : undefined;},followMessage(text){
    if(state.locked||state.busy)return;
    const normalized=String(text||'').toLowerCase();
    const product=state.products?.find(p=>normalized.includes(p.name.toLowerCase()));
    if(product&&product.id!==featuredId)feature(product);
  },setBusy(busy){state.busy=busy;picker.disabled=categorySelect.disabled=Boolean(busy||state.locked);panel.querySelectorAll('button').forEach(b=>{b.disabled=busy;});},
    closeDetails(){if(!openedId)return false;detail.hidden=true;cards.hidden=false;openedId='';cards.querySelector('button')?.focus();return true;}};
})();
