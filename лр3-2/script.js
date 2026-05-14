const circle = document.getElementById('moving-circle');

document.addEventListener('mousemove', (e) => {
    circle.style.left = (e.clientX - 30) + 'px';
    circle.style.top = (e.clientY - 30) + 'px';
});

function colorizeText() {
    const textElement = document.getElementById('colorful-text');
    const originalText = textElement.textContent.trim();
    
    const words = originalText.split(' ');
    let coloredText = '';

    words.forEach((word, wordIndex) => {
        const cleanWord = word.toLowerCase().replace(/[!,?]/g, '');

        if (cleanWord === 'магазине') {
            coloredText += `<a href="#" style="color: #3498db; text-decoration: underline; font-weight: bold;">
                магазине
            </a> `;
            return;
        }

        let processedWord = '';
        for (let i = 0; i < word.length; i++) {
            const char = word[i];
            
            if (char === ' ' || char === '!') {
                processedWord += char;
                continue;
            }

            const globalIndex = words.slice(0, wordIndex).join(' ').length + 
                              (wordIndex > 0 ? 1 : 0) + i;
            
            const color = globalIndex % 2 === 0 ? '#e74c3c' : '#3498db';
            processedWord += `<span style="color: ${color};">${char}</span>`;
        }

        if (cleanWord === 'приветствуем') {
            coloredText += `<em>${processedWord}</em> `;
        }
        else if (cleanWord === 'вас') {
            coloredText += `<span style="text-decoration: underline;">${processedWord}</span> `;
        }
        else if (word === 'в' || cleanWord === 'нашем') {
            coloredText += `<strong>${processedWord}</strong> `;
        }
        else {
            coloredText += processedWord + ' ';
        }
    });

    textElement.innerHTML = coloredText.trim();
}

window.addEventListener('load', colorizeText);