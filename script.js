// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const productCards = document.querySelectorAll('.product-card');
    const totalElement = document.querySelector('.total');
    
    // Initialize cart
    let cart = {
        items: [],
        total: 0
    };
    
    // Initialize products
    function initProducts() {
        productCards.forEach((card, index) => {
            const product = {
                id: index,
                name: card.querySelector('.card-title').textContent,
                price: parseFloat(card.querySelector('.unit-price').textContent),
                quantity: 0,
                liked: false,
                deleted: false
            };
            
            cart.items.push(product);
            
            // Event listeners
            const plusBtn = card.querySelector('.plus-btn');
            const minusBtn = card.querySelector('.minus-btn');
            const deleteBtn = card.querySelector('.delete-btn');
            const likeBtn = card.querySelector('.like-btn');
            const quantityElement = card.querySelector('.quantity');
            
            plusBtn.addEventListener('click', () => updateQuantity(index, 1));
            minusBtn.addEventListener('click', () => updateQuantity(index, -1));
            deleteBtn.addEventListener('click', () => toggleDelete(index));
            likeBtn.addEventListener('click', () => toggleLike(index));
            
            // Update UI
            updateProductUI(index);
        });
        
        updateTotal();
    }
    
    // Update product quantity
    function updateQuantity(index, change) {
        const product = cart.items[index];
        const newQuantity = product.quantity + change;
        
        if (newQuantity >= 0) {
            product.quantity = newQuantity;
            updateProductUI(index);
            updateTotal();
        }
    }
    
    // Toggle product deleted status
    function toggleDelete(index) {
        const product = cart.items[index];
        product.deleted = !product.deleted;
        
        const card = productCards[index];
        card.classList.toggle('deleted', product.deleted);
        
        updateTotal();
    }
    
    // Toggle product liked status
    function toggleLike(index) {
        const product = cart.items[index];
        product.liked = !product.liked;
        
        const likeBtn = productCards[index].querySelector('.like-btn');
        likeBtn.classList.toggle('active', product.liked);
        likeBtn.querySelector('i').className = product.liked ? 'fas fa-heart' : 'far fa-heart';
    }
    
    // Update product UI
    function updateProductUI(index) {
        const product = cart.items[index];
        const card = productCards[index];
        
        card.querySelector('.quantity').textContent = product.quantity;
    }
    
    // Update total price
    function updateTotal() {
        cart.total = cart.items.reduce((sum, product) => {
            return !product.deleted ? sum + (product.price * product.quantity) : sum;
        }, 0);
        
        totalElement.textContent = `${cart.total.toFixed(2)} $`;
    }
    
    // Initialize the application
    initProducts();
});