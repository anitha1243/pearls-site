document.addEventListener("DOMContentLoaded", () => {
	const menuGrid = document.querySelector("#menuGrid");
	const chips = document.querySelectorAll(".menu-controls .chip");
	const testimonialTrack = document.querySelector("#testimonialTrack");
	const testimonialDots = document.querySelector("#testimonialDots");
	const testimonialPrev = document.querySelector("#testimonialPrev");
	const testimonialNext = document.querySelector("#testimonialNext");

	const menuItems = [
		// Hot Drinks
		{ name: "Cappuccino", description: "Espresso with steamed milk and froth", category: "Hot Drinks" },
		{ name: "Latte", description: "Smooth blend of espresso and steamed milk", category: "Hot Drinks" },
		{ name: "Flat White", description: "Creamy milk coffee with a velvety finish", category: "Hot Drinks" },
		{ name: "Long Black", description: "Double shot over hot water", category: "Hot Drinks" },
		{ name: "Short Black", description: "Single espresso shot", category: "Hot Drinks" },
		{ name: "Macchiato", description: "Espresso with a dash of milk", category: "Hot Drinks" },
		{ name: "Piccolo", description: "Mini latte with a strong espresso base", category: "Hot Drinks" },
		{ name: "Espresso", description: "Classic single shot of coffee", category: "Hot Drinks" },
		{ name: "Hot Chocolate", description: "Rich cocoa blended with steamed milk", category: "Hot Drinks" },
		{ name: "Mocha", description: "A mix of coffee and chocolate", category: "Hot Drinks" },
		{ name: "Babychino", description: "Frothy milk for the little ones", category: "Hot Drinks" },
		{ name: "Chai Latte", description: "Spiced chai with steamed milk", category: "Hot Drinks" },
		{ name: "Dirty Chai", description: "Chai latte with an espresso shot", category: "Hot Drinks" },
		{ name: "Decaf", description: "All the flavor, none of the caffeine", category: "Hot Drinks" },
		{ name: "English Breakfast", description: "Robust and classic black tea", category: "Hot Drinks" },
		{ name: "Earl Grey", description: "Black tea infused with bergamot", category: "Hot Drinks" },
		{ name: "Green Tea", description: "Refreshing and full of antioxidants", category: "Hot Drinks" },
		{ name: "Peppermint", description: "Cooling and calming herbal tea", category: "Hot Drinks" },
		{ name: "Lemon & Ginger", description: "Zesty and invigorating blend", category: "Hot Drinks" },
		{ name: "Lady Grace", description: "Light floral infusion", category: "Hot Drinks" },
		{ name: "Camomile Blossom", description: "Soothing and caffeine-free", category: "Hot Drinks" },

		// Breakfast
		{ name: "Pancakes with Maple Syrup and Ice Cream", description: "Fluffy pancakes topped with syrup and vanilla ice cream", category: "Breakfast" },
		{ name: "Toasted Belgium Waffle", description: "Maple syrup, vanilla ice cream", category: "Breakfast" },
		{ name: "Scones with Jam & Whipped Cream", description: "Classic tea-time treat served warm", category: "Breakfast" },
		{ name: "Banana Bread", description: "Add vanilla ice cream for $4", category: "Breakfast" },
		{ name: "Porridge with Honey", description: "Our favourite healthy breakfast", category: "Breakfast" },
		{ name: "Pumpkin Soup with Toast", description: "House-made healthy pumpkin soup, 2 slices of toast", category: "Breakfast" },
		{ name: "Raisin Toast with Butter", description: "Toasted and buttered raisin bread", category: "Breakfast" },
		{ name: "2 Slices of Bread", description: "Choice of jam, Vegemite, peanut butter, or honey", category: "Breakfast" },
		{ name: "Double Cheese Toastie", description: "Grilled with extra melted cheese", category: "Breakfast" },
		{ name: "Eggs on Toast", description: "Butter, sunny-side up, poached, or scrambled", category: "Breakfast" },
		{ name: "Ham Cheese Toastie", description: "Add extra tomato for $1", category: "Breakfast" },
		{ name: "English Muffin Benedict", description: "Poached eggs, hollandaise sauce, ham", category: "Breakfast" },
		{ name: "Poached Eggs on Croissant", description: "Ham/bacon/spinach, hollandaise sauce", category: "Breakfast" },

		// Sandwich
		{ name: "Double Cheese Tomato Sandwich", description: "Cheese, tomato, toasted bread", category: "Sandwich" },
		{ name: "Ham Cheese Sandwich", description: "Ham, cheese, fresh bread", category: "Sandwich" },
		{ name: "Double Cheese Sandwich", description: "Melted cheese layers", category: "Sandwich" },
		{ name: "Ham Cheese Tomato Sandwich", description: "Ham, cheese, tomato", category: "Sandwich" },
		{ name: "Chicken Lettuce Mayo Sandwich", description: "Chicken, lettuce, mayo", category: "Sandwich" },
		{ name: "Bacon & Fried Egg Sandwich", description: "Crispy bacon, fried egg", category: "Sandwich" },
		{ name: "Veggie/Vegan Sandwich", description: "Hummus, lettuce, tomato, tomato sauce", category: "Sandwich" },
		{ name: "Egg Lettuce Mayo Sandwich", description: "Egg, lettuce, mayo", category: "Sandwich" },
		{ name: "Tuna Salad Mayo Sandwich", description: "Tuna, mayo, salad", category: "Sandwich" },

		// Burgers
		{ name: "Beef Burger Combo", description: "Lettuce, tomato, beetroot, pickle, cheese, BBQ sauce", category: "Burgers" },
		{ name: "Chicken Crumble Burger Combo", description: "Lettuce, tomato, cheese, mayo", category: "Burgers" },
		{ name: "Moroccan Grill Chicken Burger Combo", description: "Lettuce, tomato, cheese", category: "Burgers" },
		{ name: "Grill Chicken Burger Combo", description: "Lettuce, tomato, cheese, mayo", category: "Burgers" },
		{ name: "Schnitzel Burger Combo", description: "Lettuce, tomato, cheese, mayo", category: "Burgers" },
		{ name: "Veggie Burger Combo", description: "Lettuce, tomato, cheese, tomato sauce", category: "Burgers" },
		{ name: "Chicken Parmigiana, Chips & Salad", description: "Add egg $4; Add bacon $4", category: "Burgers" },
		{ name: "Sausage Roll / Spinach & Feta Roll", description: "Warm, flaky pastry roll options", category: "Burgers" },
		{ name: "Beef / Curry / Chicken & Cheese / Bacon & Cheese Pie", description: "Hearty homemade-style pies", category: "Burgers" },
		{ name: "Vegan Zatar", description: "Sesame seeds, sumac, herbs, olive oil", category: "Burgers" },
		{ name: "Vegan Burger", description: "Hummus, lettuce, tomato, tomato sauce", category: "Burgers" },
	];

	const testimonials = [
		{
			name: "Azam Iqbal",
			role: "Guest",
			quote:
				"Serving good food at reasonable price, I tried butter chicken rice and Pakistani samosa that were good. They have fresh fruit salad; halal food is here. I recommend this if you search for fresh healthy food.",
			rating: 5,
		},
		{
			name: "Isaac Rodda",
			role: "Guest",
			quote:
				"Lots of food options, owner is always perky and remembers faces quickly. Love coming here before and after train commutes. Huge respect for how far this store has come along the past year.",
			rating: 5,
		},
		{
			name: "Jena Karlis",
			role: "Guest",
			quote:
				"Absolutely incredible establishment. Food is immaculate and the service is second to none. As soon as you walk in you are greeted with a smile and the prices are excellent.",
			rating: 5,
		},
		{
			name: "Hesham Zoabi",
			role: "Guest",
			quote:
				"It's always a joy to get my morning coffee from Pearl's Glory. The staff go above and beyond to provide amazing service and are incredibly friendly.",
			rating: 5,
		},
	];

	const renderMenu = (filter) => {
		if (!menuGrid) return;
		menuGrid.innerHTML = "";

		const list = filter === "all" ? menuItems : menuItems.filter((item) => item.category === filter);

		list.forEach((item) => {
			const card = document.createElement("article");
			card.className = "menu-item";
			card.setAttribute("data-category", item.category);
			card.innerHTML = `
				<h3>${item.name}</h3>
				<p>${item.description}</p>
			`;
			menuGrid.appendChild(card);
		});
	};

	const renderStars = (count) => "★".repeat(count);

	let testimonialIndex = 0;
	let testimonialTimer;

	const renderTestimonials = () => {
		if (!testimonialTrack) return;
		testimonialTrack.innerHTML = "";
		testimonialDots && (testimonialDots.innerHTML = "");

		testimonials.forEach((item, idx) => {
			const card = document.createElement("article");
			card.className = "testimonial";
			card.innerHTML = `
				<p class="quote">${item.quote}</p>
				<footer>
					<div class="name">${item.name}</div>
					<div class="role">${item.role}</div>
					<div class="stars">${renderStars(item.rating)}</div>
				</footer>
			`;
			testimonialTrack.appendChild(card);

			if (testimonialDots) {
				const dot = document.createElement("button");
				dot.className = "dot";
				dot.setAttribute("aria-label", `Show testimonial ${idx + 1}`);
				dot.addEventListener("click", () => goToTestimonial(idx));
				testimonialDots.appendChild(dot);
			}
		});

		updateTestimonialPosition();
	};

	const updateTestimonialPosition = () => {
		if (!testimonialTrack) return;
		testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
		if (testimonialDots) {
			Array.from(testimonialDots.children).forEach((dot, idx) => {
				dot.classList.toggle("active", idx === testimonialIndex);
			});
		}
	};

	const goToTestimonial = (idx) => {
		testimonialIndex = (idx + testimonials.length) % testimonials.length;
		updateTestimonialPosition();
		restartTestimonialTimer();
	};

	const restartTestimonialTimer = () => {
		if (testimonialTimer) clearInterval(testimonialTimer);
		testimonialTimer = setInterval(() => {
			goToTestimonial(testimonialIndex + 1);
		}, 5000);
	};

	chips.forEach((chip) => {
		chip.addEventListener("click", () => {
			chips.forEach((c) => c.classList.remove("active"));
			chip.classList.add("active");
			renderMenu(chip.dataset.filter);
		});
	});

	// default to Hot Drinks on load
	chips.forEach((c) => c.classList.remove("active"));
	const defaultChip = Array.from(chips).find((c) => c.dataset.filter === "Hot Drinks") || chips[0];
	defaultChip.classList.add("active");
	renderMenu(defaultChip.dataset.filter || "Hot Drinks");

	renderTestimonials();
	restartTestimonialTimer();

	if (testimonialPrev) testimonialPrev.addEventListener("click", () => goToTestimonial(testimonialIndex - 1));
	if (testimonialNext) testimonialNext.addEventListener("click", () => goToTestimonial(testimonialIndex + 1));

	["mouseenter", "focusin"].forEach((evt) => {
		if (testimonialTrack) testimonialTrack.addEventListener(evt, () => testimonialTimer && clearInterval(testimonialTimer));
	});

	["mouseleave", "focusout"].forEach((evt) => {
		if (testimonialTrack) testimonialTrack.addEventListener(evt, () => restartTestimonialTimer());
	});
});
