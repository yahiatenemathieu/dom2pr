/**
 * Professional Color Controller
 * Optimized for ES6+ Standards
 */

document.addEventListener("DOMContentLoaded", () => {
    // DOM Element Selectors
    const colorBox = document.getElementById("color-box");
    const hexLabel = document.getElementById("hex-label");
    const changeColorBtn = document.getElementById("change-color-btn");

    /**
     * Generates a random Hex color code
     * @returns {string} Hex color
     */
    const generateRandomColor = () => {
        const hex = Math.floor(Math.random() * 16777215).toString(16);
        return `#${hex.padStart(6, '0').toUpperCase()}`;
    };

    /**
     * Updates the UI components with new styles
     */
    const handleColorChange = () => {
        const newColor = generateRandomColor();

        // Update Text and Background
        hexLabel.textContent = newColor;
        colorBox.style.backgroundColor = newColor;

        // Interaction Feedback: Add a slight pop animation
        colorBox.style.transform = "scale(1.03)";
        setTimeout(() => {
            colorBox.style.transform = "scale(1)";
        }, 100);
    };

    // Initialize Event Listener
    changeColorBtn.addEventListener("click", handleColorChange);

    // Initial load setup
    handleColorChange();
});
