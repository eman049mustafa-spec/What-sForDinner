# 🍽️ What's For Dinner

An interactive and responsive recipe web application that randomly suggests meals and displays complete recipe details including ingredients, instructions, nutrition facts, and chef tips.

## ✨ Features
- 🎲 Random meal generator
- 🖼️ Hero image with overlay (rating, prep time, cook time, servings)
- 🥘 Ingredients list
- 📝 Step-by-step instructions
- 📊 Nutrition facts cards with icons
- 👨‍🍳 Chef’s tips section
- 🔁 "Try Another Recipe" button
- 📱 Fully responsive design (mobile + desktop)

## 🛠️ Built With
- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript (DOM manipulation)
- Font Awesome icons

## 💡 How It Works
Meals are stored in a JavaScript array.  
When the user clicks **Try Another Recipe**, a random index is generated using:

```js
Math.floor(Math.random() * mealList.length)
