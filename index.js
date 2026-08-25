function seeRecipe(){
try {
    const mealRef = document.querySelector("#recipeName");
    const recipeRes = fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealRef.value}`
    );
    
recipeRes
.then((data)=>{
    return data.json();
})
.then((data)=>{
    console.log(data);

    const name = data.meals[0].strMeal;
    const instructions = data.meals[0].strInstructions;
    const country = data.meals[0].strCountry;
    const ingredient1 = data.meals[0].strIngredient1;
    const ingredient2 = data.meals[0].strIngredient2;
    const ingredient3 = data.meals[0].strIngredient3;
    const ingredient4 = data.meals[0].strIngredient4;
    const ingredient5 = data.meals[0].strIngredient5;
    const ingredient6 = data.meals[0].strIngredient6;
    const ingredient7 = data.meals[0].strIngredient7;
    const ingredient8 = data.meals[0].strIngredient8;
    const link = data.meals[0].strYoutube;

    const divRef = document.querySelector("#recipe");

    divRef.innerHTML = `The Name of Meal is <strong>"${name}"</strong> <br><br> 
    <strong>Country: </strong>${country} <br><br>
    <strong>Ingredients : </strong>${ingredient1}, ${ingredient2}, ${ingredient3}, ${ingredient4}, ${ingredient5}, ${ingredient6}, ${ingredient7}, ${ingredient8} <br><br>
    <strong>INSTRUCTIONS: <br> </strong> ${instructions} <br></br>
    <strong>Watch Full Video on Youtube: </strong>${link}`;
})
.catch((err)=>{
    console.log(err);
});
} catch(err) {
    console.log(err)
    alert("Something went wrong");
}
}