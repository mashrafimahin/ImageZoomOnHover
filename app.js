const fileInput = document.querySelector('#fileInput');
const preview = document.querySelector('.preview');
const placeholder = document.querySelector('#placeholder');
const dropArea = document.querySelector('.content');

// main image creating function
function Items(files) {
  if (files.length > 0) {
    placeholder.style.display = 'none';
  }

  for (const file of files) {
    let imageLink = URL.createObjectURL(file);

    let image = document.createElement('div');
    image.setAttribute('class', 'image');

    let img = document.createElement('img');
    img.src = imageLink;
    img.setAttribute('draggable', false);

    let icon = document.createElement('i');
    icon.setAttribute('class', 'fa-solid fa-times');

    let size = document.createElement('p');
    let sizeValue = (file.size / 1024) <= 1024
      ? Math.floor(file.size / 1024) + ' KB'
      : Math.ceil((file.size / 1024) / 1024) + ' MB';

    size.textContent = sizeValue;

    image.append(img, icon, size);
    preview.append(image);

    img.onload = () => URL.revokeObjectURL(imageLink);

    icon.addEventListener('click', (e) => {
      e.currentTarget.parentElement.remove();
      if (preview.children.length === 1) {
        placeholder.style.display = 'block';
      }
    });
  }
}

// regular input file selection
fileInput.addEventListener('change', () => {
    Items(fileInput.files);
});

// drag over function
dropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropArea.style.borderColor = 'blue'
})

// drag leave function
dropArea.addEventListener('dragleave', () => {
    dropArea.style.borderColor = '#eee'
})

// drop function
dropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dropArea.style.borderColor = '#eee'

    // convert fileInput files data to event files data
    fileInput.files = e.dataTransfer.files;

    Items(fileInput.files);
})