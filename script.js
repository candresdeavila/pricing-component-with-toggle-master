const toggleContainer = document.getElementById('toggleContainer');
const priceContainer = document.getElementById('priceContainer');

toggleContainer.innerHTML = `
<div class="flex flex-col items-center text-center gap-4">
 <h2 class="text-xl font-semibold text-gray-800 mb-4">Our Pricing</h2>
  <div class="flex items-center gap-4">
    <span id="labelAnnually" class="text-gray-500 font-medium">Annually</span>
    <label class="relative inline-block w-12 h-6">
      <input type="checkbox" id="priceToggle" class="opacity-0 w-0 h-0">
      <span
        class="slider round absolute top-0 left-0 right-0 bottom-0 bg-indigo-400 rounded-full cursor-pointer transition"></span>
      <span class="dot absolute bg-white w-5 h-5 rounded-full top-0.5 left-0.5 transition-transform"></span>
    </label>

    <span id="labelMonthly" class="text-gray-500 font-medium">Monthly</span>
  </div>
</div>
`;

const toggle = document.getElementById('priceToggle');


// Agregar funcionalidad
toggle.addEventListener('change', () => {
  const monthlyPrices = document.querySelectorAll('.price-monthly');
  const yearlyPrices = document.querySelectorAll('.price-yearly');


  if (toggle.checked) {
    // Mostrar precios mensuales
    monthlyPrices.forEach(price => price.classList.remove('hidden'));
    yearlyPrices.forEach(price => price.classList.add('hidden'));
  } else {
    // Mostrar precios anuales
    monthlyPrices.forEach(price => price.classList.add('hidden'));
    yearlyPrices.forEach(price => price.classList.remove('hidden'));
  }
});

//section pricing
const pricingSection = document.getElementById('pricingSection');

pricingSection.innerHTML = `
  <div class="flex justify-center items-center flex-col lg:flex-row gap-6">
    
    <div class="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center">
      <h4 class="font-semibold text-lg mb-4">Basic</h4>
      <h1 class="text-2xl font-bold price-monthly hidden">$19.99</h1>
      <h1 class="text-2xl font-bold price-yearly">$199.99</h1>
      <p>500 GB Storage</p>
      <p>2 Users Allowed</p>
      <p>Send up to 3 GB</p>
      <button class="mt-4 bg-gradient-to-r from-indigo-400 to-indigo-600 text-white rounded-lg px-4 py-2">LEARN MORE</button>
    </div>

    <div class="bg-gradient-to-b from-indigo-500 to-indigo-700 text-white rounded-lg shadow-lg p-8 text-center flex flex-col items-center scale-105 -mt-6">
      <h4 class="font-semibold text-lg mb-4">Professional</h4>
      <h1 class="text-2xl font-bold price-monthly hidden">$24.99</h1>
      <h1 class="text-2xl font-bold price-yearly">$249.99</h1>
      <p>1 TB Storage</p>
      <p>5 Users Allowed</p>
      <p>Send up to 10 GB</p>
      <button class="mt-4 px-4 py-2 bg-white text-black rounded">LEARN MORE</button>
    </div>

    <div class="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center">
      <h4 class="font-semibold text-lg mb-4">Master</h4>
      <h1 class="text-2xl font-bold price-monthly hidden">$39.99</h1>
      <h1 class="text-2xl font-bold price-yearly">$399.99</h1>
      <p>2 TB Storage</p>
      <p>10 Users Allowed</p>
      <p>Send up to 20 GB</p>
      <button class="mt-4 bg-gradient-to-r from-indigo-400 to-indigo-600 text-white rounded-lg px-4 py-2">LEARN MORE</button>
    </div>

  </div>
`;


