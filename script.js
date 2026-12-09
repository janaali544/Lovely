
const music = document.getElementById("music");







function unlock() {
  const password = document.getElementById("password").value;

  if (password === "love") {
    showPage("home");

    music.currentTime = 17;

    music.play().catch(() => {
      console.log("اضغطي تشغيل الأغنية إذا منع المتصفح التشغيل التلقائي");
    });

  } else {
    document.getElementById("error").textContent =
      "الباس غلط يحبيبي🙈";
  }
}





let pageHistory = [];

function showPage(pageId) {
  const currentPage = document.querySelector(".screen.active");

  if (currentPage && currentPage.id !== pageId) {
    if (currentPage.id !== "lock") {
      pageHistory.push(currentPage.id);
    }
  }

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// الرجوع للصفحة السابقة

function goBack() {
  if (pageHistory.length === 0) return;

  const previousPage = pageHistory.pop();

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(previousPage).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// إضافة زر الرجوع لكل الصفحات تلقائياً

document.querySelectorAll(".screen").forEach(screen => {
  if (screen.id !== "lock") {
    const backButton = document.createElement("button");

    backButton.className = "back-btn";
    backButton.textContent = "← رجوع";
    backButton.onclick = goBack;

    screen.appendChild(backButton);
  }
});

















// الضغط على الصور

document.querySelectorAll(".photo").forEach(photo => {
  photo.addEventListener("click", () => {
    document.getElementById("memoryMessage").textContent =
      photo.dataset.message;
  });
});

// عداد بداية معرفتنا

function updateTimer() {
  const startDate = new Date(2024, 4, 20);
  const now = new Date();

  let difference = now - startDate;

  if (difference < 0) {
    document.getElementById("timer").textContent =
      "لسه حكايتنا بتبدأ ❤️";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("timer").innerHTML =
    `${days} يوم ❤️<br>
     ${hours} ساعة 💗<br>
     ${minutes} دقيقة 💕<br>
     ${seconds} ثانية`;
}

updateTimer();
setInterval(updateTimer, 1000);

// إيقاف الأغنية عند تشغيل أي فيديو

const allVideos = document.querySelectorAll("video");

allVideos.forEach(video => {

  video.addEventListener("play", () => {
    allVideos.forEach(otherVideo => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });

    music.pause();
  });

  video.addEventListener("pause", () => {
    checkVideos();
  });

  video.addEventListener("ended", () => {
    checkVideos();
  });

});

function checkVideos() {
  const playing = Array.from(allVideos).some(video =>
    !video.paused && !video.ended
  );

  if (!playing && document.querySelector(".screen.active")?.id !== "lock") {
    music.play().catch(() => {});
  }
}

// قلوب متحركة في الخلفية

const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = ["♡", "💗", "💕", "♥" ,"🫂" , "❤️" , "🫂" , "بحبك" , "💋" , "🫠" , "بحبك" , "🫠" ,"💋" , "💌" , "💌"][Math.floor(Math.random() * 15)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 500);













const chatPhotos = document.querySelectorAll('.chat-grid .photo img');
const imageViewer = document.getElementById('imageViewer');
const fullImage = document.getElementById('fullImage');

chatPhotos.forEach(img => {
  img.addEventListener('click', function(e) {
    e.stopPropagation();

    fullImage.src = this.src;
    imageViewer.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeImage() {
  imageViewer.classList.remove('active');
  fullImage.src = '';
  document.body.style.overflow = '';
}

imageViewer.addEventListener('click', function(e) {
  if (e.target === imageViewer) {
    closeImage();
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeImage();
  }
});
