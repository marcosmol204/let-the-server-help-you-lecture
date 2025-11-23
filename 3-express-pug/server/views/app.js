(function () {
    // Read initial count from the server injected global
    let count = Number.isFinite(window.count) ? window.count : 0;

    const displayEl = document.getElementById('display');
    const decBtn = document.getElementById('decrease');
    const resetBtn = document.getElementById('reset');
    const incBtn = document.getElementById('increase');

    function render() {
        displayEl.textContent = String(count);
    }

    decBtn.addEventListener('click', () => {
        count -= 1;
        render();
    });

    resetBtn.addEventListener('click', () => {
        count = 0;
        render();
    });

    incBtn.addEventListener('click', () => {
        count += 1;
        render();
    });

    // First paint
    render();
})();
