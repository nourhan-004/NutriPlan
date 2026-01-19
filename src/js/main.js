// =========== sidebar ============

var homeSection = document.getElementById("home-section");
var productsSection = document.getElementById("products-section");
var foodLogSection = document.getElementById("foodlog-section");
var mealDetailsSection = document.getElementById("meal-details");

function home(){
    homeSection.style.display = "block";
    productsSection.style.display = "none";
    foodLogSection.style.display = "none";
    mealDetailsSection.style.display = "none";

    document.getElementById("titleSection").textContent = "Meals & Recipes";
    document.getElementById("descripSection").textContent = "Discover delicious and nutritious recipes tailored for you";

    document.getElementById("1stBar").classList.remove("text-gray-600", "hover:bg-gray-50");
    document.getElementById("1stBar").classList.add("bg-emerald-50", "text-emerald-700");
    document.getElementById("2ndBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("2ndBar").classList.add("text-gray-600", "hover:bg-gray-50");
    document.getElementById("3thBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("3thBar").classList.add("text-gray-600", "hover:bg-gray-50");
    
    document.getElementById("nameBar1").classList.remove("font-medium");
    document.getElementById("nameBar1").classList.add("font-semibold");
    document.getElementById("nameBar2").classList.remove("font-semibold");
    document.getElementById("nameBar2").classList.add("font-medium");
    document.getElementById("nameBar3").classList.remove("font-semibold");
    document.getElementById("nameBar3").classList.add("font-medium");
}

function products(){
    homeSection.style.display = "none";
    productsSection.style.display = "block";
    foodLogSection.style.display = "none";
    mealDetailsSection.style.display = "none";

    document.getElementById("titleSection").textContent = "Product Scanner";
    document.getElementById("descripSection").textContent = "Search packaged foods by name or barcode";

    document.getElementById("1stBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("1stBar").classList.add("text-gray-600", "hover:bg-gray-50");
    document.getElementById("2ndBar").classList.remove("text-gray-600", "hover:bg-gray-50");
    document.getElementById("2ndBar").classList.add("bg-emerald-50", "text-emerald-700");
    document.getElementById("3thBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("3thBar").classList.add("text-gray-600", "hover:bg-gray-50");

    document.getElementById("nameBar1").classList.remove("font-semibold");
    document.getElementById("nameBar1").classList.add("font-medium");
    document.getElementById("nameBar2").classList.remove("font-medium");
    document.getElementById("nameBar2").classList.add("font-semibold");
    document.getElementById("nameBar3").classList.remove("font-semibold");
    document.getElementById("nameBar3").classList.add("font-medium");
}

function foodLog(){
    homeSection.style.display = "none";
    productsSection.style.display = "none";
    foodLogSection.style.display = "block";
    mealDetailsSection.style.display = "none";

    document.getElementById("titleSection").textContent = "Food Log";
    document.getElementById("descripSection").textContent = "Track your daily nutrition and food intake";

    document.getElementById("1stBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("1stBar").classList.add("text-gray-600", "hover:bg-gray-50");
    document.getElementById("2ndBar").classList.remove("bg-emerald-50", "text-emerald-700");
    document.getElementById("2ndBar").classList.add("text-gray-600", "hover:bg-gray-50");
    document.getElementById("3thBar").classList.remove("text-gray-600", "hover:bg-gray-50");
    document.getElementById("3thBar").classList.add("bg-emerald-50", "text-emerald-700");

    document.getElementById("nameBar1").classList.remove("font-semibold");
    document.getElementById("nameBar1").classList.add("font-medium");
    document.getElementById("nameBar2").classList.remove("font-semibold");
    document.getElementById("nameBar2").classList.add("font-medium");
    document.getElementById("nameBar3").classList.remove("font-medium");
    document.getElementById("nameBar3").classList.add("font-semibold");
}

home()

// =========== loading All Cuisines ============

function allCuisines() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var cuisines = JSON.parse(myHttp.response).results;

        var containerCuisines = "";

        for (var i = 0; i < 25; i++){
            containerCuisines += `
                <div onclick="mealDetails('${cuisines[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${cuisines[i].thumbnail}"
                        alt="${cuisines[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${cuisines[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${cuisines[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${cuisines[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${cuisines[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${cuisines[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${cuisines[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerCuisines;

    })

    document.getElementById("recipes-count").textContent = "Showing 20 American recipes";
}

function algerian() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/search?q=algerian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var algerian = JSON.parse(myHttp.response).results;

        var containerAlgerian = "";

        for (var i = 0; i < 9; i++){
            containerAlgerian += `
                <div onclick="mealDetails('${algerian[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${algerian[i].thumbnail}"
                        alt="${algerian[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${algerian[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${algerian[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${algerian[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${algerian[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${algerian[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${algerian[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerAlgerian;

    })

    document.getElementById("recipes-count").textContent = "Showing 9 Algerian recipes";
}

function american() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=American");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var american = JSON.parse(myHttp.response).results;

        var containerAmerican = "";

        for (var i = 0; i < 20; i++){
            containerAmerican += `
                <div onclick="mealDetails('${american[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${american[i].thumbnail}"
                        alt="${american[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${american[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${american[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${american[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${american[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${american[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${american[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerAmerican;

    })

    document.getElementById("recipes-count").textContent = "Showing 20 American recipes";
}

function argentinian() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Argentinian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var argentinian = JSON.parse(myHttp.response).results;

        var containerArgentinian = "";

        for (var i = 0; i < 10; i++){
            containerArgentinian += `
                <div onclick="mealDetails('${argentinian[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${argentinian[i].thumbnail}"
                        alt="${argentinian[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${argentinian[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${argentinian[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${argentinian[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${argentinian[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${argentinian[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${argentinian[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerArgentinian;

    })

    document.getElementById("recipes-count").textContent = "Showing 10 Argentinian recipes";
}

function australian() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Australian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var australian = JSON.parse(myHttp.response).results;

        var containerAustralian = "";

        for (var i = 0; i < 13; i++){
            containerAustralian += `
                <div onclick="mealDetails('${australian[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${australian[i].thumbnail}"
                        alt="${australian[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${australian[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${australian[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${australian[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${australian[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${australian[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${australian[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerAustralian;

    })

    document.getElementById("recipes-count").textContent = "Showing 13 Australian recipes";
}

function british() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=British");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var british = JSON.parse(myHttp.response).results;

        var containerBritish = "";

        for (var i = 0; i < 20; i++){
            containerBritish += `
                <div onclick="mealDetails('${british[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${british[i].thumbnail}"
                        alt="${british[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${british[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${british[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${british[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${british[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${british[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${british[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerBritish;

    })

    document.getElementById("recipes-count").textContent = "Showing 20 British recipes";
}

function canadian() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Canadian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var canadian = JSON.parse(myHttp.response).results;

        var containerCanadian = "";

        for (var i = 0; i < 20; i++){
            containerCanadian += `
                <div onclick="mealDetails('${canadian[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${canadian[i].thumbnail}"
                        alt="${canadian[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${canadian[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${canadian[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${canadian[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${canadian[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${canadian[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${canadian[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerCanadian;

    })

    document.getElementById("recipes-count").textContent = "Showing 20 Canadian recipes";
}

function chinese() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Chinese");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var chinese = JSON.parse(myHttp.response).results;

        var containerChinese = "";

        for (var i = 0; i < 20; i++){
            containerChinese += `
                <div onclick="mealDetails('${chinese[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${chinese[i].thumbnail}"
                        alt="${chinese[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${chinese[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${chinese[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${chinese[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${chinese[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${chinese[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${chinese[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerChinese;

    })

    document.getElementById("recipes-count").textContent = "Showing 20 Chinese recipes";
}

function croatian() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Croatian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var croatian = JSON.parse(myHttp.response).results;

        var containerCroatian = "";

        for (var i = 0; i < 8; i++){
            containerCroatian += `
                <div onclick="mealDetails('${croatian[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${croatian[i].thumbnail}"
                        alt="${croatian[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${croatian[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${croatian[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${croatian[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${croatian[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${croatian[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${croatian[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerCroatian;

    })

    document.getElementById("recipes-count").textContent = "Showing 8 Croatian recipes";
}

function dutch() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Dutch");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var dutch = JSON.parse(myHttp.response).results;

        var containerDutch = "";

        for (var i = 0; i < 8; i++){
            containerDutch += `
                <div onclick="mealDetails('${dutch[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${dutch[i].thumbnail}"
                        alt="${dutch[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${dutch[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${dutch[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${dutch[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${dutch[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${dutch[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${dutch[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerDutch;

    })

    document.getElementById("recipes-count").textContent = "Showing 8 Dutch recipes";
}

function egyptain() {
    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/filter?a=Egyptian");
    myHttp.send();

    myHttp.addEventListener("load", function () {
        
        var egyptain = JSON.parse(myHttp.response).results;

        var containerEgyptain = "";

        for (var i = 0; i < 8; i++){
            containerEgyptain += `
                <div onclick="mealDetails('${egyptain[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                    data-meal-id="52772">
                    <div class="relative h-48 overflow-hidden">
                    <img
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src="${egyptain[i].thumbnail}"
                        alt="${egyptain[i].name}"
                        loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${egyptain[i].category}
                        </span>
                        <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${egyptain[i].area}
                        </span>
                    </div>
                    </div>
                    <div class="p-4">
                    <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                        ${egyptain[i].name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                        ${egyptain[i].instructions}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${egyptain[i].category}
                        </span>
                        <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${egyptain[i].area}
                        </span>
                    </div>
                    </div>
                </div>
            `;
        }

        document.getElementById("recipes-grid").innerHTML = containerEgyptain;

    })

    document.getElementById("recipes-count").textContent = "Showing 8 Egyptain recipes";
}

allCuisines()

// =========== loading Categories ============

var http = new XMLHttpRequest();

http.open("GET", "https://nutriplan-api.vercel.app/api/meals/categories");
http.send();

http.addEventListener("load", function () {

    var categories = JSON.parse(http.response).results;

    var containerCategories = "";

    for (var i = 0; i < 12; i++){
                
        containerCategories += `
            <div id="${categories[i].name}" onclick="${categories[i].name}()" class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
                data-category= ${categories[i].name}>
                <div class="flex items-center gap-2.5">
                    <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                        <i class="fa-solid fa-drumstick-bite"></i>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-900">${categories[i].name}</h3>
                    </div>
                </div>
            </div>
        `;
    }

    document.getElementById("categories-grid").innerHTML = containerCategories;

})

// =========== view Meals ============

var catHttp = new XMLHttpRequest();

catHttp.open("GET", "https://nutriplan-api.vercel.app/api/meals/categories");
catHttp.send();

catHttp.addEventListener("load", function () {

    var categories = JSON.parse(catHttp.response).results;

    for (let n = 0; n < categories.length; n++) {
        
        window[categories[n].name] = function () {
            var myHttp = new XMLHttpRequest();

            myHttp.open("GET", `https://nutriplan-api.vercel.app/api/meals/search?q=${categories[n].name.toLowerCase()}&page=1&limit=25`);
            myHttp.send();

            myHttp.addEventListener("load", function () {
                var category = JSON.parse(myHttp.response).results;
                    
                var container = "";

                for (var i = 0; i < category.length; i++) {
                    container += `
                            <div onclick="mealDetails('${category[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                                data-meal-id="52772">
                                <div class="relative h-420 overflow-hidden">
                                <img
                                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    src="${category[i].thumbnail}"
                                    alt="${category[i].name}"
                                    loading="lazy"
                                />
                                <div class="absolute bottom-3 left-3 flex gap-2">
                                    <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                                    ${category[i].category}
                                    </span>
                                    <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                                    ${category[i].area}
                                    </span>
                                </div>
                                </div>
                                <div class="p-4">
                                <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                                    ${category[i].name}
                                </h3>
                                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                                    ${category[i].instructions}
                                </p>
                                <div class="flex items-center justify-between text-xs">
                                    <span class="font-semibold text-gray-900">
                                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                    ${category[i].category}
                                    </span>
                                    <span class="font-semibold text-gray-500">
                                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                    ${category[i].area}
                                    </span>
                                </div>
                                </div>
                            </div>
                        `;
                }

                document.getElementById("recipes-grid").innerHTML = container;
                document.getElementById("recipes-count").textContent = `Showing ${category.length} ${categories[n].name} recipes`;
            });
        };
    }
})

// =========== view products ============

var productsList = [
    { name: "breakfast" }, { name: "beverages" },
    { name: "snacks" }, { name: "dairy" },
    { name: "fruits" }, { name: "vegetables" },
    { name: "breads" }, { name: "meats" },
    { name: "frozen" }, { name: "sauces" },
];

for (let n = 0; n < productsList.length; n++) {
        
        window[productsList[n].name] = function () {
            var myHttp = new XMLHttpRequest();

            myHttp.open("GET", `https://nutriplan-api.vercel.app/api/products/search?q=${productsList[n].name.toLowerCase()}&page=1&limit=24`);
            myHttp.send();

            myHttp.addEventListener("load", function () {
                var result = JSON.parse(myHttp.response).results;
                    
                var container = "";

                for (var i = 0; i < result.length; i++) {
                    container += `
                            <div onclick="" class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                                data-barcode="7613034626844">
                                <div
                                class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                                >
                                <img
                                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                    src="${result[i].image}"
                                    alt="Product Name"
                                    loading="lazy"
                                />

                                <!-- Nutri-Score Badge -->
                                <div
                                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                                >
                                    Nutri-Score A
                                </div>

                                <!-- NOVA Badge -->
                                <div
                                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                                    title="NOVA 2"
                                >
                                    ${result[i].novaGroup}
                                </div>
                                </div>

                                <div class="p-4">
                                <p
                                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                                >
                                    ${result[i].brand}
                                </p>
                                <h3
                                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                                >
                                    ${result[i].name}
                                </h3>

                                <div
                                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                                >
                                    <span
                                    ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                                    >
                                    <span
                                    ><i class="fa-solid fa-fire mr-1"></i>${result[i].nutrients.calories} kcal/100g</span>
                                </div>

                                <!-- Mini Nutrition -->
                                <div class="grid grid-cols-4 gap-1 text-center">
                                    <div class="bg-emerald-50 rounded p-1.5">
                                    <p class="text-xs font-bold text-emerald-700">${result[i].nutrients.protein}g</p>
                                    <p class="text-[10px] text-gray-500">Protein</p>
                                    </div>
                                    <div class="bg-blue-50 rounded p-1.5">
                                    <p class="text-xs font-bold text-blue-700">${result[i].nutrients.carbs}g</p>
                                    <p class="text-[10px] text-gray-500">Carbs</p>
                                    </div>
                                    <div class="bg-purple-50 rounded p-1.5">
                                    <p class="text-xs font-bold text-purple-700">${result[i].nutrients.fat}g</p>
                                    <p class="text-[10px] text-gray-500">Fat</p>
                                    </div>
                                    <div class="bg-orange-50 rounded p-1.5">
                                    <p class="text-xs font-bold text-orange-700">${result[i].nutrients.sugar}g</p>
                                    <p class="text-[10px] text-gray-500">Sugar</p>
                                    </div>
                                </div>
                                </div>
                            </div>
                        `;
                }

                document.getElementById("products-grid").innerHTML = container;
                document.getElementById("products-grid").classList.add("grid");
                document.getElementById("products-count").textContent = `Found ${result.length} products in ${productsList[n].name} cereals`;
            });
        };
}

function Noproducts(){
    var container = `
        <div class="flex flex-col items-center justify-center py-12 text-center col-12">
            <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i class="fa-solid fa-box-open text-gray-400 text-2xl"></i>
            </div>
            <p class="text-gray-500 text-lg">No products to display</p>
            <p class="text-gray-400 text-sm mt-2">Search for a product or browse by category</p>
        </div>
    `
    document.getElementById("products-grid").innerHTML = container;
    document.getElementById("products-grid").classList.remove("grid");
}

Noproducts()

// =========== Meal Details ============
var calories, totalCalories, protein, carbs, fat, fiber, sugar, saturatedFat, cholesterol, sodium,details,
    presntProtein, presntCarbs, presntFat, presntFiber, presntSugar, presntSaturatedFat;

function variablesFacts(nutritionFacts) {

    calories = nutritionFacts.perServing.calories;
    totalCalories = nutritionFacts.totals.calories;
    protein = nutritionFacts.perServing.protein;
    carbs = nutritionFacts.perServing.carbs;
    fat = nutritionFacts.perServing.fat;
    fiber = nutritionFacts.perServing.fiber;
    sugar = nutritionFacts.perServing.sugar;
    saturatedFat = nutritionFacts.perServing.saturatedFat;
    cholesterol = nutritionFacts.perServing.cholesterol;
    sodium = nutritionFacts.perServing.sodium;

    presntProtein = (protein / 50) * 100;
    presntCarbs = (carbs / 275) * 100;
    presntFat = (fat / 70) * 100;
    presntFiber = (fiber / 50) * 100;
    presntSugar = (sugar / 28) * 100;
    presntSaturatedFat = (saturatedFat / 20) * 100;

    if (presntProtein > 100) {
        presntProtein = 100;
    }
    if (presntCarbs > 100) {
        presntCarbs = 100;
    }
    if (presntFat > 100) {
        presntFat = 100;
    }
    if (presntFiber > 100) {
        presntFiber = 100;
    }
    if (presntSugar > 100) {
        presntSugar = 100;
    }
    if (presntSaturatedFat > 100) {
        presntSaturatedFat = 100;
    }
}

function mealDetails(mealId){
    homeSection.style.display = "none";
    productsSection.style.display = "none";
    foodLogSection.style.display = "none";
    mealDetailsSection.style.display = "block";

    document.getElementById("titleSection").textContent = "Recipe Details";
    document.getElementById("descripSection").textContent = "View full recipe information and nutrition facts";

    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", `https://nutriplan-api.vercel.app/api/meals/${mealId}`);
    myHttp.send();

    myHttp.addEventListener("load", function () {

        if (myHttp.readyState == 4) {
            
            details = JSON.parse(myHttp.response).result;

            var containerDetails = "";
            var lengthIngredients = details.ingredients.length;
            var lengthInstructions = details.instructions.length;
            
            containerDetails += `
                    <!-- Back Button -->
                    <button onclick="backToMeals()" id="back-to-meals-btn"
                            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Back to Recipes</span>
                    </button>

                    <!-- Hero Section -->
                    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                            <div class="relative h-80 md:h-96">
                                <img
                                src="${details.thumbnail}"
                                alt="${details.name}"
                                class="w-full h-full object-cover"
                                />
                                <div
                                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                                ></div>
                                <div class="absolute bottom-0 left-0 right-0 p-8">
                                    <div class="flex items-center gap-3 mb-3">
                                        <span
                                        class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                                        >${details.category}</span
                                        >
                                        <span
                                        class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                                        >${details.area}</span
                                        >
                                    </div>
                                    <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                                        ${details.name}
                                    </h1>
                                    <div class="flex items-center gap-6 text-white/90">
                                        <span class="flex items-center gap-2">
                                        <i class="fa-solid fa-clock"></i>
                                        <span>30 min</span>
                                        </span>
                                        <span class="flex items-center gap-2">
                                        <i class="fa-solid fa-utensils"></i>
                                        <span id="hero-servings">4 servings</span>
                                        </span>
                                        <span class="flex items-center gap-2">
                                        <i class="fa-solid fa-fire"></i>
                                        <span id="hero-calories">485 cal/serving</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex flex-wrap gap-3 mb-8">
                            <button id="log-meal-btn" onclick="logThisMeal('${details.id}')"
                                class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                                data-meal-id="52772">
                                <i class="fa-solid fa-clipboard-list"></i>
                                <span>Log This Meal</span>
                            </button>
                    </div>

                    <!-- Main Content Grid -->
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <!-- Left Column - Ingredients & Instructions -->
                            <div class="lg:col-span-2 space-y-8">
                                <!-- Ingredients -->
                                <div class="bg-white rounded-2xl shadow-lg p-6">
                                    <h2
                                        class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                                    >
                                        <i class="fa-solid fa-list-check text-emerald-600"></i>
                                        Ingredients
                                        <span class="text-sm font-normal text-gray-500 ml-auto"
                                        >${lengthIngredients} items</span
                                        >
                                    </h2>
                                    <div id="ingredients" class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        
                                    </div>
                                </div>

                                <div class="bg-white rounded-2xl shadow-lg p-6">
                                    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                                        Instructions
                                    </h2>
                                    <div id="instructions" class="space-y-4">
                                        
                                    </div>
                                </div>

                                <div class="bg-white rounded-2xl shadow-lg p-6">
                                    <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <i class="fa-solid fa-video text-red-500"></i>
                                        Video Tutorial
                                    </h2>

                                    <div id="video"
                                        class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                                    >
                                        
                                    </div>
                                </div>
                                </div>
                                
                                <div class="space-y-6">
                                    <!-- Nutrition Facts -->
                                    <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                                        <h2
                                            class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                                        >
                                            <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                                            Nutrition Facts
                                        </h2>
                                        <div id="nutrition-facts-container">

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
            `;
            document.getElementById("meal-details").innerHTML = containerDetails;
            
            var containerIngredients = "";
            for (var i = 0; i < lengthIngredients; i++) {
                containerIngredients += `
                        <div
                            class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                            <input
                                type="checkbox"
                                class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                            />
                            <span class="text-gray-700">
                                <span class="font-medium text-gray-900">${details.ingredients[i].measure}</span>
                                ${details.ingredients[i].ingredient}
                            </span>
                        </div>
                `;
            }
            document.getElementById("ingredients").innerHTML = containerIngredients;

            var containerInstructions = "";

            for (var k = 1; k <= lengthInstructions; k++) {
                containerInstructions += `
                        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                            <div
                                class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                            >
                                ${k}
                            </div>
                            <p class="text-gray-700 leading-relaxed pt-2">
                                ${details.instructions[k - 1]}
                            </p>
                        </div>
                    `;
            }
            document.getElementById("instructions").innerHTML = containerInstructions;
                

            var containerVideo = "";
            containerVideo += `
                <iframe
                    src="${details.youtube.replace("watch?v=", "embed/")}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            `;

            document.getElementById("video").innerHTML = containerVideo;


            var http = new XMLHttpRequest();

            http.open("POST", `https://nutriplan-api.vercel.app/api/nutrition/analyze`);
            http.setRequestHeader("X-API-KEY", "nb79C1aIaW2773p36C1VEKDU7VBMeDdF4RMh4sP2");
            http.setRequestHeader("Content-Type", "application/json");


            http.send(JSON.stringify({
                ingredients: details.ingredients.map(ing => `${ing.measure} ${ing.ingredient}`)
            }));

            http.addEventListener("load", function () {
                
                if (http.readyState == 4) {

                    var nutritionFacts = JSON.parse(http.response).data;

                    variablesFacts(nutritionFacts)
            
                    var containerFacts = `
                        <p class="text-sm text-gray-500 mb-4">Per serving</p>

                        <div
                        class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                        >
                            <p class="text-sm text-gray-600">Calories per serving</p>
                            <p class="text-4xl font-bold text-emerald-600">${calories}</p>
                            <p class="text-xs text-gray-500 mt-1">Total: ${totalCalories} cal</p>
                        </div>

                        <div class="space-y-4">
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                                <span class="text-gray-700">Protein</span>
                                </div>
                                <span class="font-bold text-gray-900">${protein}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-emerald-500 h-2 rounded-full"
                                style="width: ${presntProtein}%"
                                ></div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                                <span class="text-gray-700">Carbs</span>
                                </div>
                                <span class="font-bold text-gray-900">${carbs}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-blue-500 h-2 rounded-full"
                                style="width: ${presntCarbs}%"
                                ></div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                                <span class="text-gray-700">Fat</span>
                                </div>
                                <span class="font-bold text-gray-900">${fat}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-purple-500 h-2 rounded-full"
                                style="width: ${presntFat}%"
                                ></div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                                <span class="text-gray-700">Fiber</span>
                                </div>
                                <span class="font-bold text-gray-900">${fiber}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-orange-500 h-2 rounded-full"
                                style="width: ${presntFiber}%"
                                ></div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                                    <span class="text-gray-700">Sugar</span>
                                </div>  
                                <span class="font-bold text-gray-900">${sugar}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-pink-500 h-2 rounded-full"
                                style="width: ${presntSugar}%"
                                ></div>
                            </div>

                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                                    <span class="text-gray-700">Saturated Fat</span>
                                </div>  
                                <span class="font-bold text-gray-900">${saturatedFat}g</span>
                            </div>
                            <div class="w-full bg-gray-100 rounded-full h-2">
                                <div
                                class="bg-red-500 h-2 rounded-full"
                                style="width: ${presntSaturatedFat}%"
                                ></div>
                            </div>

                        </div>

                        <div class="mt-6 pt-6 border-t border-gray-100">
                            <h3 class="text-sm font-semibold text-gray-900 mb-3">
                                Other
                            </h3>
                            <div class="grid grid-cols-2 gap-3 text-sm">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Cholesterol</span>
                                    <span class="font-medium">${cholesterol}g</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Sodium</span>
                                    <span class="font-medium">${sodium}g</span>
                                </div>
                            </div>
                        </div>
                    `;
                    document.getElementById("nutrition-facts-container").innerHTML = containerFacts;
                }
                
            })
        }
    })  
}

function backToMeals(){
    homeSection.style.display = "block";
    productsSection.style.display = "none";
    foodLogSection.style.display = "none";
    mealDetailsSection.style.display = "none";

    document.getElementById("titleSection").textContent = "Meals & Recipes";
    document.getElementById("descripSection").textContent = "Discover delicious and nutritious recipes tailored for you";
}

// =========== Search ============

var searchMeals = document.getElementById("search-input");

function mealsSearch() {

    var word = searchMeals.value.toLowerCase();

    var myHttp = new XMLHttpRequest();
    myHttp.open("GET", `https://nutriplan-api.vercel.app/api/meals/search?q=${word}&page=1&limit=1000`);
    myHttp.send();

    myHttp.addEventListener("load", function () {
        if (myHttp.readyState == 4) {
            var category = JSON.parse(myHttp.response).results;

            var container = "";

            for (var i = 0; i < category.length; i++) {
                
                if (category[i].name.toLowerCase().includes(word) || category[i].ingredients.ingredient.toLowerCase().includes(word)) {
                    
                    container += `
                            <div onclick="mealDetails('${category[i].id}')" class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                                data-meal-id="52772">
                                <div class="relative h-420 overflow-hidden">
                                <img
                                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    src="${category[i].thumbnail}"
                                    alt="${category[i].name}"
                                    loading="lazy"
                                />
                                <div class="absolute bottom-3 left-3 flex gap-2">
                                    <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                                    ${category[i].category}
                                    </span>
                                    <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                                    ${category[i].area}
                                    </span>
                                </div>
                                </div>
                                <div class="p-4">
                                <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                                    ${category[i].name}
                                </h3>
                                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                                    ${category[i].instructions}
                                </p>
                                <div class="flex items-center justify-between text-xs">
                                    <span class="font-semibold text-gray-900">
                                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                    ${category[i].category}
                                    </span>
                                    <span class="font-semibold text-gray-500">
                                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                    ${category[i].area}
                                    </span>
                                </div>
                                </div>
                            </div>
                        `;
                }
            }
            document.getElementById("recipes-grid").innerHTML = container;
        }
    })
}

var searchInput = document.getElementById("product-search-input");

function productSearch() {

    var word = searchInput.value.toLowerCase();

    var myHttp = new XMLHttpRequest();
    myHttp.open("GET", `https://nutriplan-api.vercel.app/api/products/search?q=${word}&page=1&limit=1000`);
    myHttp.send();

    myHttp.addEventListener("load", function () {
        if (myHttp.readyState == 4) {
            var result = JSON.parse(myHttp.response).results;

            var container = "";

            for (var i = 0; i < result.length; i++) {
                
                if (result[i].name.toLowerCase().includes(word)) {
                    
                    container += `
                        <div onclick="" class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                            data-barcode="7613034626844">
                            <div
                            class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                            >
                            <img
                                class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                src="${result[i].image}"
                                alt="Product Name"
                                loading="lazy"
                            />

                            <!-- Nutri-Score Badge -->
                            <div
                                class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                            >
                                Nutri-Score A
                            </div>

                            <!-- NOVA Badge -->
                            <div
                                class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                                title="NOVA 2"
                            >
                                ${result[i].novaGroup}
                            </div>
                            </div>

                            <div class="p-4">
                            <p
                                class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                            >
                                ${result[i].brand}
                            </p>
                            <h3
                                class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                            >
                                ${result[i].name}
                            </h3>

                            <div
                                class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                            >
                                <span
                                ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                                >
                                <span
                                ><i class="fa-solid fa-fire mr-1"></i>${result[i].nutrients.calories} kcal/100g</span>
                            </div>

                            <!-- Mini Nutrition -->
                            <div class="grid grid-cols-4 gap-1 text-center">
                                <div class="bg-emerald-50 rounded p-1.5">
                                <p class="text-xs font-bold text-emerald-700">${result[i].nutrients.protein}g</p>
                                <p class="text-[10px] text-gray-500">Protein</p>
                                </div>
                                <div class="bg-blue-50 rounded p-1.5">
                                <p class="text-xs font-bold text-blue-700">${result[i].nutrients.carbs}g</p>
                                <p class="text-[10px] text-gray-500">Carbs</p>
                                </div>
                                <div class="bg-purple-50 rounded p-1.5">
                                <p class="text-xs font-bold text-purple-700">${result[i].nutrients.fat}g</p>
                                <p class="text-[10px] text-gray-500">Fat</p>
                                </div>
                                <div class="bg-orange-50 rounded p-1.5">
                                <p class="text-xs font-bold text-orange-700">${result[i].nutrients.sugar}g</p>
                                <p class="text-[10px] text-gray-500">Sugar</p>
                                </div>
                            </div>
                            </div>
                        </div>
                    `;
                }
            }
            document.getElementById("products-grid").innerHTML = container;
            document.getElementById("products-grid").classList.add("grid");
        }
    })
}

var barcodeInput = document.getElementById("barcode-input");

function barcodeScanner() {

    var barcode = barcodeInput.value;

    var myHttp = new XMLHttpRequest();
    myHttp.open("GET", `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
    myHttp.send();

    myHttp.addEventListener("load", function () {
        if (myHttp.readyState == 4) {
            var result = JSON.parse(myHttp.response).result;

            var container = "";
                
            if (String(result.barcode) == String(barcode)) {
                    
                    container += `
                        <div onclick="" class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                            data-barcode="7613034626844">
                            <div
                            class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                            >
                            <img
                                class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                src="${result.image}"
                                alt="Product Name"
                                loading="lazy"
                            />

                            <!-- Nutri-Score Badge -->
                            <div
                                class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                            >
                                Nutri-Score A
                            </div>

                            <!-- NOVA Badge -->
                            <div
                                class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                                title="NOVA 2"
                            >
                                ${result.novaGroup}
                            </div>
                            </div>

                            <div class="p-4">
                            <p
                                class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                            >
                                ${result.brand}
                            </p>
                            <h3
                                class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                            >
                                ${result.name}
                            </h3>

                            <div
                                class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                            >
                                <span
                                ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                                >
                                <span
                                ><i class="fa-solid fa-fire mr-1"></i>${result.nutrients.calories} kcal/100g</span>
                            </div>

                            <!-- Mini Nutrition -->
                            <div class="grid grid-cols-4 gap-1 text-center">
                                <div class="bg-emerald-50 rounded p-1.5">
                                <p class="text-xs font-bold text-emerald-700">${result.nutrients.protein}g</p>
                                <p class="text-[10px] text-gray-500">Protein</p>
                                </div>
                                <div class="bg-blue-50 rounded p-1.5">
                                <p class="text-xs font-bold text-blue-700">${result.nutrients.carbs}g</p>
                                <p class="text-[10px] text-gray-500">Carbs</p>
                                </div>
                                <div class="bg-purple-50 rounded p-1.5">
                                <p class="text-xs font-bold text-purple-700">${result.nutrients.fat}g</p>
                                <p class="text-[10px] text-gray-500">Fat</p>
                                </div>
                                <div class="bg-orange-50 rounded p-1.5">
                                <p class="text-xs font-bold text-orange-700">${result.nutrients.sugar}g</p>
                                <p class="text-[10px] text-gray-500">Sugar</p>
                                </div>
                            </div>
                            </div>
                        </div>
                    `;
            }
            document.getElementById("products-grid").innerHTML = container;
            document.getElementById("products-grid").classList.add("grid");
        }
    })
}

// =========== Log This Meal ============

function logThisMeal(mealId) {

    var myHttp = new XMLHttpRequest();

    myHttp.open("GET", `https://nutriplan-api.vercel.app/api/meals/${mealId}`);
    myHttp.send();

    myHttp.addEventListener("load", function () {

        if (myHttp.readyState == 4) {
            
            details = JSON.parse(myHttp.response).result;

            var http = new XMLHttpRequest();

            http.open("POST", `https://nutriplan-api.vercel.app/api/nutrition/analyze`);
            http.setRequestHeader("X-API-KEY", "nb79C1aIaW2773p36C1VEKDU7VBMeDdF4RMh4sP2");
            http.setRequestHeader("Content-Type", "application/json");

            http.send(JSON.stringify({
                ingredients: details.ingredients.map(ing => `${ing.measure} ${ing.ingredient}`)
            }));

            http.addEventListener("load", function () {

                if (http.readyState == 4) {

                    var nutritionFacts = JSON.parse(http.response).data;
                    
                    variablesFacts(nutritionFacts)
                    console.log(nutritionFacts);

                    var mealButton = `
                        <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" id="log-meal-modal">
                            <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                                <div class="flex items-center gap-4 mb-6">
                                    <img src="${details.thumbnail}" alt="${details.name}" class="w-16 h-16 rounded-xl object-cover">
                                    <div>
                                        <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                                        <p class="text-gray-500 text-sm">${details.name}</p>
                                    </div>
                                </div>
                                
                                <div class="mb-6">
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                                    <div class="flex items-center gap-3">
                                        <button id="decrease-servings" onclick="valuedecrease()" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"></path></svg></i>
                                        </button>
                                        <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                                        <button id="increase-servings" onclick="valueincrease()" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                                        </button>
                                    </div>
                                </div>
                                
                                
                                <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                                    <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                                    <div class="grid grid-cols-4 gap-2 text-center">
                                        <div>
                                            <p class="text-lg font-bold text-emerald-600" id="modal-calories">${calories}</p>
                                            <p class="text-xs text-gray-500">Calories</p>
                                        </div>
                                        <div>
                                            <p class="text-lg font-bold text-blue-600" id="modal-protein">${protein}g</p>
                                            <p class="text-xs text-gray-500">Protein</p>
                                        </div>
                                        <div>
                                            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${carbs}g</p>
                                            <p class="text-xs text-gray-500">Carbs</p>
                                        </div>
                                        <div>
                                            <p class="text-lg font-bold text-purple-600" id="modal-fat">${fat}g</p>
                                            <p class="text-xs text-gray-500">Fat</p>
                                        </div>
                                    </div>
                                </div>
                                
                                
                                <div class="flex gap-3">
                                    <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                                        Cancel
                                    </button>
                                    <button id="confirm-log-meal" onclick="confirmLog()" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                                        <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                                        Log Meal
                                    </button>
                                </div>
                            </div>
                        </div>
                    `
                    document.body.insertAdjacentHTML('beforeend', mealButton);

                    var modal = document.getElementById("log-meal-modal");
                    modal.addEventListener("click", function (e) {
                        if (e.target.id === "log-meal-modal") {
                            modal.remove(); 
                        }
                    });                  
                }                       
            })           
        }
    })
}

function valueincrease() {
    var input = document.getElementById("meal-servings");
    input.value = Number(input.value) + 0.5;
}

function valuedecrease() {
    var input = document.getElementById("meal-servings");
    if (Number(input.value) > 0.5) {
        input.value = Number(input.value) - 0.5;
    }
}

// =========== Confirm Log ============

function confirmLog() {
    var servings = parseFloat(document.getElementById("meal-servings").value) || 1;

    var finalCals = Math.round(calories * servings);
    var finalProtein = Math.round(protein * servings);
    var finalCarbs = Math.round(carbs * servings);
    var finalFat = Math.round(fat * servings);

    var logList = document.getElementById("logged-items-list");
    var mealLogEntry = `
        <div class="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div class="flex items-center gap-3">
                <img src="${details.thumbnail}" class="w-10 h-10 rounded-lg object-cover">
                <div>
                    <h4 class="font-bold text-sm text-gray-900">${details.name}</h4>
                    <p class="text-[10px] text-gray-500">${servings} servings • ${finalCals} kcal</p>
                </div>
            </div>
            <div class="text-right text-[10px] font-bold text-emerald-600">+${finalCals} kcal</div>
        </div>
    `;
    
    if (logList.querySelector('.text-center')) {
        logList.innerHTML = ''; 
    }
    logList.insertAdjacentHTML('beforeend', mealLogEntry);

    updateLogProgress("calories", finalCals, 2000);
    updateLogProgress("protein", finalProtein, 50);
    updateLogProgress("carbs", finalCarbs, 250);
    updateLogProgress("fat", finalFat, 65);

    document.getElementById("log-meal-modal").remove();
}

function updateLogProgress(type, newValue, goal) {
    var valEl = document.getElementById(`log-${type}-val`);
    var barEl = document.getElementById(`log-${type}-bar`);
    
    if (valEl && barEl) {
        var current = parseFloat(valEl.innerText) || 0;
        var total = current + newValue;
        valEl.innerText = total;
        
        var percentage = Math.min((total / goal) * 100, 100); 
        barEl.style.width = percentage + "%";
    }
}
