// State Management
let uploadedImages = [];
let selectedLayout = null;
let currentCollage = null;

// Layout Definitions
const layouts = [
    {
        id: 'grid-2',
        name: '2장 가로',
        description: '2개의 사진을 나란히',
        minPhotos: 2,
        grid: { rows: 1, cols: 2 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-2-vertical',
        name: '2장 세로',
        description: '2개의 사진을 위아래로',
        minPhotos: 2,
        grid: { rows: 2, cols: 1 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 0, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-3-horizontal',
        name: '3장 가로',
        description: '3개의 사진을 가로로',
        minPhotos: 3,
        grid: { rows: 1, cols: 3 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-3-left',
        name: '3장 왼쪽 강조',
        description: '왼쪽 1장, 오른쪽 2장',
        minPhotos: 3,
        grid: { rows: 2, cols: 2 },
        cells: [
            { row: 0, col: 0, rowSpan: 2, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 1, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-3-top',
        name: '3장 위쪽 강조',
        description: '위쪽 1장, 아래 2장',
        minPhotos: 3,
        grid: { rows: 2, cols: 2 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 2 },
            { row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 1, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-4',
        name: '4장 정사각형',
        description: '2x2 그리드',
        minPhotos: 4,
        grid: { rows: 2, cols: 2 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 1, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-4-horizontal',
        name: '4장 가로',
        description: '4개의 사진을 가로로',
        minPhotos: 4,
        grid: { rows: 1, cols: 4 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 2, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 3, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-6',
        name: '6장 그리드',
        description: '2x3 그리드',
        minPhotos: 6,
        grid: { rows: 2, cols: 3 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 2, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    },
    {
        id: 'grid-9',
        name: '9장 그리드',
        description: '3x3 그리드',
        minPhotos: 9,
        grid: { rows: 3, cols: 3 },
        cells: [
            { row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 0, col: 2, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 1, col: 2, rowSpan: 1, colSpan: 1 },
            { row: 2, col: 0, rowSpan: 1, colSpan: 1 },
            { row: 2, col: 1, rowSpan: 1, colSpan: 1 },
            { row: 2, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    }
];

// DOM Elements
const uploadArea = document.getElementById('upload-area');
const fileInput = document.getElementById('file-input');
const uploadBtn = document.getElementById('upload-btn');
const photoPreview = document.getElementById('photo-preview');
const uploadSection = document.getElementById('upload-section');
const layoutSection = document.getElementById('layout-section');
const collageSection = document.getElementById('collage-section');
const layoutGrid = document.getElementById('layout-grid');
const canvas = document.getElementById('collage-canvas');
const ctx = canvas.getContext('2d');
const spacingSlider = document.getElementById('spacing-slider');
const spacingValue = document.getElementById('spacing-value');
const bgColorInput = document.getElementById('bg-color');
const canvasSizeSelect = document.getElementById('canvas-size');
const downloadBtn = document.getElementById('download-btn');
const backBtn = document.getElementById('back-btn');

// Event Listeners
uploadBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // 버튼 클릭 시 상위 영역으로 이벤트 전파 중단
    fileInput.click();
});

uploadArea.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);

// Drag and Drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    handleFiles(files);
});

// Toolbar Controls
spacingSlider.addEventListener('input', (e) => {
    spacingValue.textContent = e.target.value + 'px';
    if (selectedLayout) {
        drawCollage();
    }
});

bgColorInput.addEventListener('input', () => {
    if (selectedLayout) {
        drawCollage();
    }
});

canvasSizeSelect.addEventListener('change', () => {
    if (selectedLayout) {
        drawCollage();
    }
});

backBtn.addEventListener('click', () => {
    collageSection.style.display = 'none';
    layoutSection.style.display = 'block';
    selectedLayout = null;
});

downloadBtn.addEventListener('click', downloadCollage);

// File Handling
function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    handleFiles(files);
}

function handleFiles(files) {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
        alert('이미지 파일을 선택해주세요.');
        return;
    }

    imageFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                uploadedImages.push(img);
                displayPhotoPreview();
                updateLayoutOptions();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function displayPhotoPreview() {
    photoPreview.innerHTML = '';

    uploadedImages.forEach((img, index) => {
        const photoItem = document.createElement('div');
        photoItem.className = 'photo-item';

        const imgElement = document.createElement('img');
        imgElement.src = img.src;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'photo-item-remove';
        removeBtn.innerHTML = '×';
        removeBtn.onclick = (e) => {
            e.stopPropagation();
            removePhoto(index);
        };

        photoItem.appendChild(imgElement);
        photoItem.appendChild(removeBtn);
        photoPreview.appendChild(photoItem);
    });

    if (uploadedImages.length > 0) {
        layoutSection.style.display = 'block';
    }
}

function removePhoto(index) {
    uploadedImages.splice(index, 1);
    displayPhotoPreview();
    updateLayoutOptions();

    if (uploadedImages.length === 0) {
        layoutSection.style.display = 'none';
        collageSection.style.display = 'none';
    }
}

function updateLayoutOptions() {
    layoutGrid.innerHTML = '';

    const availableLayouts = layouts.filter(layout => uploadedImages.length >= layout.minPhotos);

    availableLayouts.forEach(layout => {
        const layoutOption = createLayoutOption(layout);
        layoutGrid.appendChild(layoutOption);
    });
}

function createLayoutOption(layout) {
    const option = document.createElement('div');
    option.className = 'layout-option';

    const preview = document.createElement('div');
    preview.className = 'layout-preview';
    preview.style.gridTemplateRows = `repeat(${layout.grid.rows}, 1fr)`;
    preview.style.gridTemplateColumns = `repeat(${layout.grid.cols}, 1fr)`;

    layout.cells.forEach(cell => {
        const cellDiv = document.createElement('div');
        cellDiv.className = 'layout-preview-cell';
        cellDiv.style.gridRow = `${cell.row + 1} / span ${cell.rowSpan}`;
        cellDiv.style.gridColumn = `${cell.col + 1} / span ${cell.colSpan}`;
        preview.appendChild(cellDiv);
    });

    const name = document.createElement('div');
    name.className = 'layout-name';
    name.textContent = layout.name;

    const description = document.createElement('div');
    description.className = 'layout-description';
    description.textContent = layout.description;

    option.appendChild(preview);
    option.appendChild(name);
    option.appendChild(description);

    option.addEventListener('click', () => selectLayout(layout));

    return option;
}

function selectLayout(layout) {
    selectedLayout = layout;
    layoutSection.style.display = 'none';
    collageSection.style.display = 'block';
    drawCollage();
}

function drawCollage() {
    const spacing = parseInt(spacingSlider.value);
    const bgColor = bgColorInput.value;
    const sizeOption = canvasSizeSelect.value;

    let canvasWidth, canvasHeight;
    if (sizeOption === '1080') {
        canvasWidth = canvasHeight = 1080;
    } else if (sizeOption === '1920x1080') {
        canvasWidth = 1920;
        canvasHeight = 1080;
    } else if (sizeOption === '1080x1920') {
        canvasWidth = 1080;
        canvasHeight = 1920;
    }

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Calculate cell dimensions
    const { rows, cols } = selectedLayout.grid;
    const totalSpacingX = spacing * (cols + 1);
    const totalSpacingY = spacing * (rows + 1);
    const cellWidth = (canvasWidth - totalSpacingX) / cols;
    const cellHeight = (canvasHeight - totalSpacingY) / rows;

    // Draw images
    selectedLayout.cells.forEach((cell, index) => {
        if (index >= uploadedImages.length) return;

        const img = uploadedImages[index];
        const x = spacing + cell.col * (cellWidth + spacing);
        const y = spacing + cell.row * (cellHeight + spacing);
        const width = cellWidth * cell.colSpan + spacing * (cell.colSpan - 1);
        const height = cellHeight * cell.rowSpan + spacing * (cell.rowSpan - 1);

        // Calculate aspect ratio
        const imgAspect = img.width / img.height;
        const cellAspect = width / height;

        let sx, sy, sWidth, sHeight;

        if (imgAspect > cellAspect) {
            // Image is wider
            sHeight = img.height;
            sWidth = sHeight * cellAspect;
            sx = (img.width - sWidth) / 2;
            sy = 0;
        } else {
            // Image is taller
            sWidth = img.width;
            sHeight = sWidth / cellAspect;
            sx = 0;
            sy = (img.height - sHeight) / 2;
        }

        ctx.drawImage(img, sx, sy, sWidth, sHeight, x, y, width, height);
    });
}

function downloadCollage() {
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `collage-${timestamp}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
}

// Initialize
updateLayoutOptions();
