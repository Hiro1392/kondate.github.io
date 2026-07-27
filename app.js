const SHOPPING_DATA_VERSION = "pantry-checklist-and-recipe-sharing-v4";
const PANTRY_DATA_VERSION = "empty-pantry-with-recipe-checklist-v1";
const STORAGE_PREFIX = "kondate:v1:";

const defaultIngredients = [
  { name: "豚こまぎれ肉", category: "肉", aliases: ["豚こま", "豚こま切れ肉"] },
  { name: "豚バラ薄切り肉", category: "肉", aliases: ["豚バラ"] },
  { name: "豚ロース肉", category: "肉", aliases: ["豚ロース", "とんカツ用"] },
  { name: "豚ひき肉", category: "肉", aliases: ["豚挽き肉", "豚ミンチ"] },
  { name: "牛切り落とし肉", category: "肉", aliases: ["牛切り落とし", "牛こま"] },
  { name: "鶏もも肉", category: "肉", aliases: ["鶏もも"] },
  { name: "鶏胸肉", category: "肉", aliases: ["鶏むね肉", "鶏むね"] },
  { name: "鶏ささ身", category: "肉", aliases: ["ささ身", "ささみ"] },
  { name: "鶏ひき肉", category: "肉", aliases: ["鶏ミンチ"] },
  { name: "鮭", category: "魚", aliases: ["さけ", "サーモン"] },
  { name: "めかじき", category: "魚", aliases: ["メカジキ"] },
  { name: "さわら", category: "魚", aliases: ["鰆"] },
  { name: "たら", category: "魚", aliases: ["鱈"] },
  { name: "かぼちゃ", category: "野菜", aliases: ["南瓜"] },
  { name: "じゃがいも", category: "野菜", aliases: ["じゃが芋"] },
  { name: "かぶ", category: "野菜", aliases: ["蕪"] },
  { name: "かぶの葉", category: "野菜", aliases: [] },
  { name: "小松菜", category: "野菜", aliases: [] },
  { name: "豆苗", category: "野菜", aliases: [] },
  { name: "水菜", category: "野菜", aliases: [] },
  { name: "白菜キムチ", category: "野菜", aliases: ["キムチ"] },
  { name: "えのきだけ", category: "野菜", aliases: ["えのき"] },
  { name: "しいたけ", category: "野菜", aliases: ["椎茸"] },
  { name: "しめじ", category: "野菜", aliases: [] },
  { name: "まいたけ", category: "野菜", aliases: ["舞茸"] },
  { name: "マッシュルーム", category: "野菜", aliases: [] },
  { name: "玉ねぎ", category: "野菜", aliases: ["玉葱"] },
  { name: "ねぎ", category: "野菜", aliases: ["長ねぎ", "長ネギ"] },
  { name: "にら", category: "野菜", aliases: ["ニラ"] },
  { name: "ピーマン", category: "野菜", aliases: [] },
  { name: "赤パプリカ", category: "野菜", aliases: [] },
  { name: "黄パプリカ", category: "野菜", aliases: [] },
  { name: "にんじん", category: "野菜", aliases: ["人参"] },
  { name: "キャベツ", category: "野菜", aliases: [] },
  { name: "大根", category: "野菜", aliases: [] },
  { name: "長いも", category: "野菜", aliases: ["長芋"] },
  { name: "さやいんげん", category: "野菜", aliases: ["いんげん"] },
  { name: "赤とうがらし", category: "野菜", aliases: ["赤唐辛子", "とうがらし"] },
  { name: "セロリ", category: "野菜", aliases: [] },
  { name: "レモンの薄切り", category: "野菜", aliases: ["レモン"] },
  { name: "万能ねぎ", category: "野菜", aliases: ["ねぎ"] },
  { name: "パクチー", category: "野菜", aliases: ["香菜"] },
  { name: "青じそ", category: "野菜", aliases: ["大葉"] },
  { name: "三つ葉", category: "野菜", aliases: [] },
  { name: "ベビーリーフ", category: "野菜", aliases: [] },
  { name: "しょうが", category: "野菜", aliases: ["生姜", "ショウガ"] },
  { name: "にんにく", category: "野菜", aliases: ["ニンニク", "大蒜"] },
  { name: "バター", category: "その他", aliases: [] },
  { name: "卵", category: "卵・豆腐", aliases: ["たまご"] },
  { name: "ごはん", category: "その他", aliases: ["ご飯", "米"] },
  { name: "梅干し", category: "その他", aliases: ["梅干"] },
  { name: "春巻きの皮", category: "その他", aliases: [] },
  { name: "ホワイトソース缶", category: "その他", aliases: ["ホワイトソース"] },
  { name: "牛乳", category: "その他", aliases: [] },
  { name: "塩こぶ", category: "その他", aliases: ["塩昆布"] },
  { name: "わかめ(乾燥)", category: "その他", aliases: ["わかめ", "乾燥わかめ"] },
  { name: "ヨーグルト(無糖)", category: "その他", aliases: ["ヨーグルト"] },
];

const defaultPantry = [];

const categories = ["肉", "魚", "野菜", "卵・豆腐"];
const shoppingCategoryOrder = ["肉", "魚", "野菜", "卵・豆腐", "その他"];
const seasoningCategory = "調味料";
const textLimits = {
  shoppingItem: 120,
  shoppingAmount: 60,
  recipeName: 120,
  servings: 40,
  book: 160,
  memo: 2000,
};

let recipes = [];
let selectedCategory = "";
let selectedIngredient = "";
let selectedRecipeId = "";
let pendingRecipeId = "";
let shoppingItems = loadJson("shoppingItems", []);
let selectedShoppingRecipes = loadJson("selectedShoppingRecipes", []);

if (getStorageItem("shoppingDataVersion") !== SHOPPING_DATA_VERSION) {
  shoppingItems = [];
  selectedShoppingRecipes = [];
  saveJson("shoppingItems", shoppingItems);
  saveJson("selectedShoppingRecipes", selectedShoppingRecipes);
  setStorageItem("shoppingDataVersion", SHOPPING_DATA_VERSION);
}

if (getStorageItem("pantryDataVersion") !== PANTRY_DATA_VERSION) {
  saveJson("pantry", defaultPantry);
  setStorageItem("pantryDataVersion", PANTRY_DATA_VERSION);
}

const recipeCount = document.querySelector("#recipeCount");
const ingredientSearch = document.querySelector("#ingredientSearch");
const categoryTabs = document.querySelector("#categoryTabs");
const ingredientGrid = document.querySelector("#ingredientGrid");
const pantryInput = document.querySelector("#pantryInput");
const tagFilter = document.querySelector("#tagFilter");
const selectedIngredientLabel = document.querySelector("#selectedIngredient");
const recipeList = document.querySelector("#recipeList");
const shoppingEmpty = document.querySelector("#shoppingEmpty");
const shoppingList = document.querySelector("#shoppingList");
const shoppingForm = document.querySelector("#shoppingForm");
const recipeForm = document.querySelector("#recipeForm");
const pantryDialog = document.querySelector("#pantryDialog");
const pantrySelectionForm = document.querySelector("#pantrySelectionForm");
const pantryDialogTitle = document.querySelector("#pantryDialogTitle");
const pantryIngredientChoices = document.querySelector("#pantryIngredientChoices");

pantryInput.value = loadJson("pantry", defaultPantry).join("、");

document.querySelector("#clearFilters").addEventListener("click", () => {
  selectedCategory = "";
  selectedIngredient = "";
  selectedRecipeId = "";
  ingredientSearch.value = "";
  tagFilter.value = "";
  render();
});

document.querySelector("#clearShopping").addEventListener("click", () => {
  selectedRecipeId = "";
  shoppingItems = [];
  selectedShoppingRecipes = [];
  saveJson("shoppingItems", shoppingItems);
  saveJson("selectedShoppingRecipes", selectedShoppingRecipes);
  setStorageItem("shoppingDataVersion", SHOPPING_DATA_VERSION);
  renderRecipes();
  renderShoppingList();
});

ingredientSearch.addEventListener("input", () => {
  selectedIngredient = ingredientSearch.value.trim();
  renderIngredients();
  renderRecipes();
});

pantryInput.addEventListener("input", () => {
  saveJson("pantry", uniqueIngredientNames(getPantryItems()));
  rebuildShoppingItems();
  renderRecipes();
  renderShoppingList();
});

tagFilter.addEventListener("change", renderRecipes);

document.querySelector("#closePantryDialog").addEventListener("click", closePantryDialog);
document.querySelector("#cancelPantrySelection").addEventListener("click", closePantryDialog);

pantryDialog.addEventListener("close", () => {
  pendingRecipeId = "";
  pantryIngredientChoices.innerHTML = "";
});

pantrySelectionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmPantrySelection();
});

shoppingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(shoppingForm);
  const itemName = limitText(form.get("item"), textLimits.shoppingItem);
  const amount = limitText(form.get("amount"), textLimits.shoppingAmount) || "必要量";
  if (!itemName) return;

  addManualShoppingItem(itemName, amount);
  shoppingForm.reset();
  renderShoppingList();
});

recipeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(recipeForm);
  const main = splitWords(form.get("main"));
  const subs = splitWords(form.get("subs"));
  const seasonings = splitWords(form.get("seasonings"));
  const recipe = {
    id: `recipe_${Date.now()}`,
    name: limitText(form.get("name"), textLimits.recipeName),
    mainIngredients: main,
    ingredients: [
      ...main.map((name) => ({ name, amount: "", category: guessCategory(name) })),
      ...subs.map((name) => ({ name, amount: "", category: guessCategory(name) })),
      ...seasonings.map((name) => ({ name, amount: "", category: guessCategory(name) })),
    ],
    tags: splitWords(form.get("tags")),
    time: boundedNumber(form.get("time"), 1, 1440),
    servings: limitText(form.get("servings"), textLimits.servings),
    book: limitText(form.get("book"), textLimits.book),
    page: boundedNumber(form.get("page"), 1, 99999) || "",
    memo: limitText(form.get("memo"), textLimits.memo),
  };

  recipes = [recipe, ...recipes];
  saveJson("recipes", recipes);
  selectedIngredient = main[0] || "";
  selectedRecipeId = recipe.id;
  ingredientSearch.value = selectedIngredient;
  recipeForm.reset();
  render();
});

async function init() {
  try {
    const response = await fetch("recipes.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`recipes.json ${response.status}`);
    const data = await response.json();
    const currentVersion = getStorageItem("recipeDataVersion");
    if (currentVersion !== data.version) {
      saveJson("recipes", data.recipes);
      setStorageItem("recipeDataVersion", data.version);
      shoppingItems = [];
      selectedShoppingRecipes = [];
      saveJson("shoppingItems", shoppingItems);
      saveJson("selectedShoppingRecipes", selectedShoppingRecipes);
      setStorageItem("shoppingDataVersion", SHOPPING_DATA_VERSION);
    }
    recipes = loadJson("recipes", data.recipes);
  } catch (error) {
    recipeList.innerHTML = '<div class="empty-state">レシピJSONを読み込めませんでした。</div>';
    console.error(error);
    return;
  }
  render();
}

function render() {
  recipeCount.textContent = recipes.length;
  renderCategories();
  renderTags();
  renderIngredients();
  renderRecipes();
  renderShoppingList();
}

function renderCategories() {
  categoryTabs.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `tab-button${selectedCategory === category ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      selectedCategory = selectedCategory === category ? "" : category;
      selectedIngredient = "";
      ingredientSearch.value = "";
      renderIngredients();
      renderRecipes();
    });
    categoryTabs.appendChild(button);
  });
}

function renderIngredients() {
  const query = ingredientSearch.value.trim().toLowerCase();
  const ingredients = getAllIngredients().filter((ingredient) => {
    const categoryMatches = !selectedCategory || ingredient.category === selectedCategory;
    const textMatches =
      !query ||
      ingredient.name.toLowerCase().includes(query) ||
      ingredient.aliases.some((alias) => alias.toLowerCase().includes(query));
    return categoryMatches && textMatches;
  });

  ingredientGrid.innerHTML = "";
  ingredients.forEach((ingredient) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `ingredient-button${selectedIngredient === ingredient.name ? " active" : ""}`;
    button.textContent = ingredient.name;
    button.addEventListener("click", () => {
      selectedIngredient = ingredient.name;
      ingredientSearch.value = ingredient.name;
      renderIngredients();
      renderRecipes();
    });
    ingredientGrid.appendChild(button);
  });

  if (!ingredients.length) {
    ingredientGrid.innerHTML = '<div class="empty-state">一致する食材がありません。</div>';
  }
}

function renderTags() {
  const current = tagFilter.value;
  const tags = [...new Set(recipes.flatMap((recipe) => recipe.tags))].sort((a, b) => a.localeCompare(b, "ja"));
  tagFilter.innerHTML = '<option value="">すべてのタグ</option>';
  tags.forEach((tag) => {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = tag;
    tagFilter.appendChild(option);
  });
  tagFilter.value = tags.includes(current) ? current : "";
}

function renderRecipes() {
  const pantry = getPantryItems();
  const selectedTag = tagFilter.value;
  const query = selectedIngredient || ingredientSearch.value.trim();
  const candidates = recipes
    .filter((recipe) => !query || recipeMatchesIngredient(recipe, query))
    .filter((recipe) => !selectedTag || recipe.tags.includes(selectedTag))
    .map((recipe) => ({ recipe, missing: getMissingIngredients(recipe, pantry) }))
    .sort((a, b) => a.missing.length - b.missing.length || a.recipe.time - b.recipe.time);

  selectedIngredientLabel.textContent = query ? `${query} を使うレシピ` : "食材を選択してください";
  recipeList.innerHTML = "";

  if (!candidates.length) {
    recipeList.innerHTML = '<div class="empty-state">該当するレシピがありません。</div>';
    return;
  }

  candidates.forEach(({ recipe, missing }) => {
    const card = document.createElement("article");
    card.className = `recipe-card${selectedRecipeId === recipe.id ? " selected" : ""}`;
    const missingText = missing.length ? `${missing.length}品不足` : "不足なし";
    const missingNames = missing.length ? missing.map((item) => item.name).join("、") : "なし";
    card.innerHTML = `
      <div class="recipe-topline">
        <h3 class="recipe-title">${escapeHtml(recipe.name)}</h3>
        <span class="missing-badge${missing.length ? "" : " none"}">${missingText}</span>
      </div>
      <div class="recipe-meta">
        ${recipe.time ? `<span>${escapeHtml(recipe.time)}分</span>` : ""}
        ${recipe.servings ? `<span>${escapeHtml(recipe.servings)}</span>` : ""}
        ${recipe.book ? `<span>${escapeHtml(recipe.book)}${recipe.page ? ` p.${escapeHtml(recipe.page)}` : ""}</span>` : ""}
      </div>
      <div class="ingredient-line">必要食材: ${recipe.ingredients.map((item) => escapeHtml(item.name)).join("、")}</div>
      <div class="ingredient-line">足りない食材: ${escapeHtml(missingNames)}</div>
      ${recipe.memo ? `<div class="ingredient-line">メモ: ${escapeHtml(recipe.memo)}</div>` : ""}
      <div class="tag-row">${recipe.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
      <button class="primary-button" type="button">家にある食材を選んで追加</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      selectedRecipeId = recipe.id;
      renderRecipes();
      openPantrySelectionDialog(recipe);
    });
    recipeList.appendChild(card);
  });
}

function openPantrySelectionDialog(recipe) {
  pendingRecipeId = recipe.id;
  pantryDialogTitle.textContent = recipe.name;
  pantryIngredientChoices.innerHTML = "";

  const pantryKeys = new Set(getPantryItems().map(ingredientIdentity));
  const selectableIngredients = getSelectableRecipeIngredients(recipe);

  selectableIngredients.forEach((item) => {
    const label = document.createElement("label");
    label.className = "pantry-choice";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "pantryIngredient";
    checkbox.value = item.name;
    checkbox.checked = pantryKeys.has(ingredientIdentity(item.name));

    const name = document.createElement("span");
    name.className = "pantry-choice-name";
    name.textContent = item.name;

    const amount = document.createElement("span");
    amount.className = "pantry-choice-amount";
    amount.textContent = `${item.category || "その他"} · ${item.amount || "必要量"}`;

    label.append(checkbox, name, amount);
    pantryIngredientChoices.appendChild(label);
  });

  if (!selectableIngredients.length) {
    pantryIngredientChoices.innerHTML = '<div class="empty-state">確認できる食材・調味料がありません。</div>';
  }

  if (typeof pantryDialog.showModal === "function") {
    pantryDialog.showModal();
  } else {
    pantryDialog.setAttribute("open", "");
  }
}

function closePantryDialog() {
  if (typeof pantryDialog.close === "function" && pantryDialog.open) {
    pantryDialog.close();
    return;
  }
  pantryDialog.removeAttribute("open");
  pendingRecipeId = "";
  pantryIngredientChoices.innerHTML = "";
}

function confirmPantrySelection() {
  const recipe = recipes.find((item) => item.id === pendingRecipeId);
  if (!recipe) {
    closePantryDialog();
    return;
  }

  const selectableIngredients = getSelectableRecipeIngredients(recipe);
  const affectedKeys = new Set(selectableIngredients.map((item) => ingredientIdentity(item.name)));
  const pantryItems = getPantryItems().filter((name) => !affectedKeys.has(ingredientIdentity(name)));
  const checkedIngredients = [...pantryIngredientChoices.querySelectorAll('input[name="pantryIngredient"]:checked')].map(
    (input) => input.value,
  );
  const nextPantry = uniqueIngredientNames([...pantryItems, ...checkedIngredients]);

  pantryInput.value = nextPantry.join("、");
  saveJson("pantry", nextPantry);
  addRecipeToShoppingList(recipe);
  closePantryDialog();
  renderRecipes();
  renderShoppingList();
}

function addRecipeToShoppingList(recipe) {
  if (!selectedShoppingRecipes.includes(recipe.name)) {
    selectedShoppingRecipes.push(recipe.name);
  }
  saveJson("selectedShoppingRecipes", selectedShoppingRecipes);
  rebuildShoppingItems();
}

function rebuildShoppingItems() {
  const previousItems = new Map(shoppingItems.map((item) => [item.key, item]));
  const nextItems = new Map();

  shoppingItems.forEach((item) => {
    getShoppingContributions(item)
      .filter((contribution) => contribution.source === "manual")
      .forEach((contribution) => {
        addShoppingContribution(nextItems, item, contribution, previousItems);
      });
  });

  selectedShoppingRecipes.forEach((recipeName) => {
    const recipe = recipes.find((item) => item.name === recipeName);
    if (!recipe) return;

    const recipeKeys = new Set();
    getMissingIngredients(recipe, getPantryItems()).forEach((item) => {
      const key = getShoppingKey(item.category, item.name);
      if (recipeKeys.has(key)) return;
      recipeKeys.add(key);
      addShoppingContribution(
        nextItems,
        item,
        {
          source: "recipe",
          recipe: recipe.name,
          amount: item.amount || "必要量",
        },
        previousItems,
      );
    });
  });

  shoppingItems = [...nextItems.values()];
  saveJson("shoppingItems", shoppingItems);
}

function addManualShoppingItem(name, amount) {
  const category = guessCategory(name);
  const normalizedCategory = category === seasoningCategory ? "その他" : category;
  const key = getShoppingKey(normalizedCategory, name);
  const existing = shoppingItems.find((shoppingItem) => shoppingItem.key === key);
  if (existing) {
    existing.contributions = getShoppingContributions(existing);
    existing.contributions.push({ source: "manual", amount: amount || "必要量" });
  } else {
    shoppingItems.push({
      key,
      name,
      category: normalizedCategory || "その他",
      contributions: [{ source: "manual", amount: amount || "必要量" }],
      checked: false,
    });
  }
  saveJson("shoppingItems", shoppingItems);
}

function addShoppingContribution(target, item, contribution, previousItems) {
  const category = item.category || "その他";
  const key = getShoppingKey(category, item.name);
  let shoppingItem = target.get(key);

  if (!shoppingItem) {
    shoppingItem = {
      key,
      name: item.name,
      category,
      contributions: [],
      checked: previousItems.get(key)?.checked || false,
    };
    target.set(key, shoppingItem);
  }

  const isDuplicateRecipe =
    contribution.source === "recipe" &&
    shoppingItem.contributions.some(
      (existing) => existing.source === "recipe" && existing.recipe === contribution.recipe,
    );
  if (!isDuplicateRecipe) {
    shoppingItem.contributions.push(contribution);
  }
}

function getShoppingContributions(item) {
  if (Array.isArray(item.contributions)) return [...item.contributions];

  const amounts = Array.isArray(item.amounts) ? item.amounts : [];
  const recipeNames = Array.isArray(item.recipes) ? item.recipes : [];
  if (recipeNames.length) {
    return recipeNames.map((recipeName, index) => ({
      source: "recipe",
      recipe: recipeName,
      amount: amounts[index] || "必要量",
    }));
  }
  return amounts.map((amount) => ({ source: "manual", amount: amount || "必要量" }));
}

function getShoppingKey(category, name) {
  return `${normalize(category || "その他")}:${ingredientIdentity(name)}`;
}

function renderShoppingList() {
  shoppingList.innerHTML = "";
  const recipeNames = getSelectedShoppingRecipeNames();
  shoppingEmpty.style.display = shoppingItems.length || recipeNames.length ? "none" : "block";

  if (shoppingItems.length) {
    const grouped = shoppingItems.reduce((result, item) => {
      const category = item.category || "その他";
      result[category] = result[category] || [];
      result[category].push(item);
      return result;
    }, {});

    sortCategories(Object.keys(grouped)).forEach((category) => {
      const group = document.createElement("section");
      group.className = "shopping-group";
      group.innerHTML = `<h3>${escapeHtml(category)}</h3>`;
      grouped[category].forEach((item) => {
        const row = document.createElement("label");
        row.className = `shopping-item${item.checked ? " checked" : ""}`;
        const amounts = getShoppingContributions(item).map((contribution) => contribution.amount);
        row.innerHTML = `
          <input type="checkbox" ${item.checked ? "checked" : ""} />
          <span>${escapeHtml(item.name)}</span>
          <span class="amount">${escapeHtml(formatAmounts(amounts))}</span>
        `;
        row.querySelector("input").addEventListener("change", (event) => {
          item.checked = event.target.checked;
          row.classList.toggle("checked", item.checked);
          saveJson("shoppingItems", shoppingItems);
        });
        group.appendChild(row);
      });
      shoppingList.appendChild(group);
    });
  } else if (recipeNames.length) {
    const noShoppingNeeded = document.createElement("div");
    noShoppingNeeded.className = "shopping-empty";
    noShoppingNeeded.textContent = "家にある食材と調味料で作れます。";
    shoppingList.appendChild(noShoppingNeeded);
  }

  if (recipeNames.length) {
    const selectedRecipes = document.createElement("section");
    selectedRecipes.className = "selected-recipes";
    selectedRecipes.innerHTML = `
      <div class="selected-recipes-heading">
        <h3>選んだレシピ</h3>
        <button class="ghost-button share-button" type="button">共有</button>
      </div>
      <ul>${recipeNames.map((name) => `<li>${escapeHtml(name)}</li>`).join("")}</ul>
      <p class="share-status" aria-live="polite"></p>
    `;
    const shareStatus = selectedRecipes.querySelector(".share-status");
    selectedRecipes.querySelector(".share-button").addEventListener("click", () => {
      shareSelectedRecipes(recipeNames, shareStatus);
    });
    shoppingList.appendChild(selectedRecipes);
  }
}

function getSelectedShoppingRecipeNames() {
  return [...new Set(selectedShoppingRecipes)];
}

async function shareSelectedRecipes(recipeNames, statusElement) {
  const weekLabel = getCurrentWeekLabel();
  const shareText = [`今週の献立（${weekLabel}）`, ...recipeNames.map((name, index) => `${index + 1}. ${name}`)].join(
    "\n",
  );
  const canvas = createRecipeShareCanvas(recipeNames, weekLabel);
  const imageUrl = canvas.toDataURL("image/png");
  const imageBlob = dataUrlToBlob(imageUrl);
  const fileName = `kondate-${formatDateForFile(new Date())}.png`;
  const imageFile =
    typeof File === "function" ? new File([imageBlob], fileName, { type: "image/png" }) : null;

  try {
    if (
      imageFile &&
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [imageFile] })
    ) {
      statusElement.textContent = "共有画面を開いています。";
      await navigator.share({
        title: "今週の献立",
        text: shareText,
        files: [imageFile],
      });
      statusElement.textContent = "献立画像を共有しました。";
      return;
    }

    if (typeof navigator.share === "function") {
      statusElement.textContent = "共有画面を開いています。";
      await navigator.share({
        title: "今週の献立",
        text: shareText,
      });
      statusElement.textContent = "献立を共有しました。";
      return;
    }

    downloadRecipeShareImage(imageUrl, fileName);
    const copied = await copyShareText(shareText);
    statusElement.textContent = copied
      ? "献立画像を保存し、共有用テキストをコピーしました。"
      : "献立画像を保存しました。";
  } catch (error) {
    if (error?.name === "AbortError") {
      statusElement.textContent = "共有をキャンセルしました。";
      return;
    }
    console.error(error);
    downloadRecipeShareImage(imageUrl, fileName);
    statusElement.textContent = "共有画面を開けなかったため、献立画像を保存しました。";
  }
}

function createRecipeShareCanvas(recipeNames, weekLabel) {
  const width = 1080;
  const horizontalPadding = 80;
  const contentWidth = width - horizontalPadding * 2;
  const measuringCanvas = document.createElement("canvas");
  const measuringContext = measuringCanvas.getContext("2d");
  measuringContext.font = '700 42px "Yu Gothic", "Hiragino Sans", sans-serif';

  const wrappedRecipeNames = recipeNames.map((name) =>
    wrapCanvasText(measuringContext, name, contentWidth - 150),
  );
  const itemHeights = wrappedRecipeNames.map((lines) => Math.max(104, lines.length * 56 + 40));
  const listHeight = itemHeights.reduce((total, height) => total + height, 0) + Math.max(0, recipeNames.length - 1) * 18;
  const height = Math.max(720, 280 + listHeight + 130);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");

  context.fillStyle = "#fff8ef";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#fbefe0";
  context.fillRect(0, 0, width, 220);

  context.fillStyle = "#a9442b";
  context.font = '800 64px "Yu Gothic", "Hiragino Sans", sans-serif';
  context.fillText("今週の献立", horizontalPadding, 105);
  context.fillStyle = "#7b6f63";
  context.font = '600 30px "Yu Gothic", "Hiragino Sans", sans-serif';
  context.fillText(weekLabel, horizontalPadding, 165);

  let y = 260;
  wrappedRecipeNames.forEach((lines, index) => {
    const itemHeight = itemHeights[index];
    context.fillStyle = "#fffdf8";
    context.fillRect(horizontalPadding, y, contentWidth, itemHeight);
    context.strokeStyle = "#eadfce";
    context.lineWidth = 2;
    context.strokeRect(horizontalPadding, y, contentWidth, itemHeight);

    context.beginPath();
    context.arc(horizontalPadding + 54, y + itemHeight / 2, 30, 0, Math.PI * 2);
    context.fillStyle = "#d96b4a";
    context.fill();
    context.fillStyle = "#ffffff";
    context.font = '800 30px "Segoe UI", sans-serif';
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(String(index + 1), horizontalPadding + 54, y + itemHeight / 2);

    context.fillStyle = "#35281f";
    context.font = '700 42px "Yu Gothic", "Hiragino Sans", sans-serif';
    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    const firstLineY = y + (itemHeight - lines.length * 56) / 2 + 43;
    lines.forEach((line, lineIndex) => {
      context.fillText(line, horizontalPadding + 120, firstLineY + lineIndex * 56);
    });

    y += itemHeight + 18;
  });

  context.fillStyle = "#7b6f63";
  context.font = '500 24px "Yu Gothic", "Hiragino Sans", sans-serif';
  context.textAlign = "left";
  context.fillText("食材から作る献立メモ", horizontalPadding, height - 54);
  return canvas;
}

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  let currentLine = "";

  [...String(text)].forEach((character) => {
    const candidate = currentLine + character;
    if (currentLine && context.measureText(candidate).width > maxWidth) {
      lines.push(currentLine);
      currentLine = character;
    } else {
      currentLine = candidate;
    }
  });

  if (currentLine) lines.push(currentLine);
  return lines.length ? lines : [""];
}

function getCurrentWeekLabel(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const mondayOffset = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - mondayOffset);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const startText = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(start);
  const endText = new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
  }).format(end);
  return `${startText} - ${endText}`;
}

function formatDateForFile(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dataUrlToBlob(dataUrl) {
  const [header, encoded] = dataUrl.split(",");
  const mimeType = header.match(/data:(.*?);base64/)?.[1] || "image/png";
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mimeType });
}

function downloadRecipeShareImage(imageUrl, fileName) {
  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

async function copyShareText(text) {
  if (!navigator.clipboard?.writeText) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function getAllIngredients() {
  const map = new Map(defaultIngredients.map((item) => [item.name, { ...item }]));
  recipes.flatMap((recipe) => recipe.ingredients).forEach((item) => {
    if (!map.has(item.name) && item.category !== seasoningCategory) {
      map.set(item.name, { name: item.name, category: item.category || "その他", aliases: [] });
    }
  });
  return [...map.values()].sort((a, b) => {
    const categoryDiff = categories.indexOf(a.category) - categories.indexOf(b.category);
    return categoryDiff || a.name.localeCompare(b.name, "ja");
  });
}

function recipeMatchesIngredient(recipe, query) {
  const normalizedQuery = normalize(query);
  return (
    recipe.ingredients.some((item) => normalize(item.name).includes(normalizedQuery)) ||
    recipe.mainIngredients.some((item) => normalize(item).includes(normalizedQuery))
  );
}

function getMissingIngredients(recipe, pantry) {
  const pantrySet = new Set(pantry.map(ingredientIdentity));
  return recipe.ingredients.filter((item) => {
    if (item.category === seasoningCategory) return false;
    return !pantrySet.has(ingredientIdentity(item.name));
  });
}

function getSelectableRecipeIngredients(recipe) {
  const seen = new Set();
  return recipe.ingredients.filter((item) => {
    const key = ingredientIdentity(item.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getPantryItems() {
  return splitWords(pantryInput.value);
}

function uniqueIngredientNames(names) {
  const seen = new Set();
  return names.filter((name) => {
    const key = ingredientIdentity(name);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function ingredientIdentity(value) {
  const normalizedValue = normalize(value);
  const exact = defaultIngredients.find((item) => normalize(item.name) === normalizedValue);
  if (exact) return normalize(exact.name);

  const aliased = defaultIngredients.find((item) =>
    item.aliases.some((alias) => normalize(alias) === normalizedValue),
  );
  return normalize(aliased?.name || value);
}

function splitWords(value) {
  return String(value || "")
    .slice(0, 2000)
    .split(/[、,\n]/)
    .map((item) => item.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 100);
}

function limitText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function boundedNumber(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < min) return 0;
  return Math.min(Math.trunc(number), max);
}

function guessCategory(name) {
  const normalizedName = normalize(name);
  if (["しょうが", "生姜", "ショウガ", "にんにく", "ニンニク", "大蒜"].some((item) => normalize(item) === normalizedName)) {
    return "野菜";
  }
  const found = getAllIngredients().find((item) => {
    return normalize(item.name) === normalizedName || item.aliases.some((alias) => normalize(alias) === normalizedName);
  });
  return found?.category || "その他";
}

function sortCategories(categoryNames) {
  return categoryNames.sort((a, b) => {
    const aIndex = shoppingCategoryOrder.includes(a) ? shoppingCategoryOrder.indexOf(a) : 99;
    const bIndex = shoppingCategoryOrder.includes(b) ? shoppingCategoryOrder.indexOf(b) : 99;
    return aIndex - bIndex || a.localeCompare(b, "ja");
  });
}

function formatAmounts(amounts) {
  return amounts.filter(Boolean).join(" + ");
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function loadJson(key, fallback) {
  try {
    const storedValue = getStorageItem(key);
    if (!storedValue) return Array.isArray(fallback) ? [...fallback] : fallback;

    const parsedValue = JSON.parse(storedValue);
    if (Array.isArray(fallback) && !Array.isArray(parsedValue)) return [...fallback];
    return parsedValue ?? fallback;
  } catch {
    return Array.isArray(fallback) ? [...fallback] : fallback;
  }
}

function saveJson(key, value) {
  try {
    return setStorageItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`保存データをJSONへ変換できませんでした: ${key}`, error);
    return false;
  }
}

function getStorageItem(key) {
  try {
    const scopedKey = `${STORAGE_PREFIX}${key}`;
    const scopedValue = localStorage.getItem(scopedKey);
    if (scopedValue !== null) return scopedValue;

    const legacyValue = localStorage.getItem(key);
    if (legacyValue !== null) {
      try {
        localStorage.setItem(scopedKey, legacyValue);
      } catch {
        return legacyValue;
      }
    }
    return legacyValue;
  } catch (error) {
    console.warn(`保存データを読み込めませんでした: ${key}`, error);
    return null;
  }
}

function setStorageItem(key, value) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, value);
    return true;
  } catch (error) {
    console.warn(`保存データを書き込めませんでした: ${key}`, error);
    return false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
