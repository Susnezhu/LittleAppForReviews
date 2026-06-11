const input = document.getElementById('imageInput');
const preview = document.getElementById('preview');

const settings = document.getElementById('settings')
const settingForm = document.getElementById('setting-form')

const reviewAmound = document.getElementById('reviewAmound')

const resultContent = document.getElementById('resultContent')


let isDragging = false;
let offsetX = 0;
let offsetY = 0;

input.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (!file) return;

  const imageUrl = URL.createObjectURL(file);

  preview.src = imageUrl;
});

settingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('settings confirmed');
  reviewAmound += 1
})

reviewAmound.addEventListener('change', (event) => {
  console.log('amound changed:', reviewAmound.value)
  createFields()
})

const createFields = () => {
  settings.innerHTML = ''
  resultContent.innerHTML = ''

  for (let index = 0; index < reviewAmound.value; index++) {
    const settingPiece = document.createElement('div')
    settingPiece.className = 'settingPiece'

    const service = document.createElement('input');
    service.placeholder = 'Услуга'

    const text = document.createElement('input');
    text.placeholder = 'Текст отзыва'

    const client = document.createElement('input');
    client.placeholder = 'Кто написал отзыв'


    settingPiece.appendChild(service)
    settingPiece.appendChild(text)
    settingPiece.appendChild(client)
    settings.appendChild(settingPiece)


    const comment = document.createElement('div')
    comment.className = 'comment'

    const commentS = document.createElement('p')
    const commentT = document.createElement('p')
    const commentC = document.createElement('p')
    const stars = document.createElement('img')
    stars.src = 'stars.png';
    stars.className = 'stars'

    commentS.className = 'commentService'
    commentT.className = 'commentText'
    commentC.className = 'commentClient'

    comment.appendChild(commentS)
    comment.appendChild(stars)
    comment.appendChild(commentT)
    comment.appendChild(commentC)

    service.addEventListener('change', (event) => {
      commentS.textContent = service.value;
    })
    text.addEventListener('change', (event) => {
      commentT.textContent = text.value;
    })
    client.addEventListener('change', (event) => {
      commentC.textContent = client.value;
    })

    comment.addEventListener('pointerdown', (e) => {
      isDragging = true;

      offsetX = e.clientX - comment.offsetLeft;
      offsetY = e.clientY - comment.offsetTop;

      comment.setPointerCapture(e.pointerId);
    });

    comment.addEventListener('pointermove', (e) => {
      if (!isDragging) return;

      comment.style.left = `${e.clientX - offsetX}px`;
      comment.style.top = `${e.clientY - offsetY}px`;
    });

    comment.addEventListener('pointerdown', (e) => {
      isDragging = true;

      offsetX = e.clientX - comment.offsetLeft;
      offsetY = e.clientY - comment.offsetTop;

      comment.setPointerCapture(e.pointerId);
    });

    comment.addEventListener('pointerup', () => {
      isDragging = false;
    });

    resultContent.appendChild(comment)
  }
}

createFields()






