document.addEventListener("DOMContentLoaded", () => {

  const openBtn = document.getElementById("openDetails");
  const overlay = document.getElementById("detailsOverlay");
  const closeBtn = document.getElementById("closeDetails");

  openBtn.addEventListener("click", () => {
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden"; // 🔒 قفل الخلفية
  });

  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = ""; // 🔓 فتح الخلفية
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.style.display = "none";
      document.body.style.overflow = "";
    }
  });

});


document.addEventListener("DOMContentLoaded", () => {

  const favBtn = document.querySelector(".fav-btn"); // هذا الزر فقط
  const toast = document.getElementById("favToast");

  favBtn.addEventListener("click", () => {
    toast.style.display = "block";

    // إعادة الأنيميشن
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");

    // إخفاء تلقائي
    setTimeout(() => {
      toast.style.display = "none";
    }, 2500);
  });

});

document.addEventListener("DOMContentLoaded", () => {

  const cartBtn = document.querySelector(".cart-btn"); // زر السلة فقط
  const cartToast = document.getElementById("cartToast");

  cartBtn.addEventListener("click", () => {
    cartToast.style.display = "block";

    // إعادة الأنيميشن
    cartToast.classList.remove("show");
    void cartToast.offsetWidth;
    cartToast.classList.add("show");

    // إخفاء تلقائي
    setTimeout(() => {
      cartToast.style.display = "none";
    }, 2500);
  });

});


document.addEventListener("DOMContentLoaded", () => {

  const errorBtns = document.querySelectorAll(".fav-btn.already"); // أي زر يحمل هذه الفئة
  const errorToast = document.getElementById("errorToast");

  errorBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      errorToast.style.display = "block";

      // إعادة الأنيميشن
      errorToast.classList.remove("show");
      void errorToast.offsetWidth;
      errorToast.classList.add("show");

      // إخفاء تلقائي
      setTimeout(() => {
        errorToast.style.display = "none";
      }, 2500);
    });
  });

});
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openSupport");
  const overlay = document.getElementById("supportOverlay");
  const closeBtn = document.getElementById("closeSupport");

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });

  overlay.addEventListener("click", (e) => {
    if(e.target === overlay){
      overlay.style.display = "none";
      document.body.style.overflow = "";
    }
  });
});


window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


document.addEventListener("DOMContentLoaded", () => {

  const scrollBtn = document.getElementById("scrollBtn");
  const icon = scrollBtn.querySelector("i");

  // عند الضغط
  scrollBtn.addEventListener("click", () => {
    if (window.scrollY > 300) {
      // نطلع لفوق
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // ننزل لتحت
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  });

  // نغير الأيقونة حسب مكانك في الصفحة
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      icon.classList.remove("fa-arrow-down");
      icon.classList.add("fa-arrow-up");
    } else {
      icon.classList.remove("fa-arrow-up");
      icon.classList.add("fa-arrow-down");
    }
  });

});


document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");
  let isPlaying = false;

  musicBtn.addEventListener("click", () => {
    if (!isPlaying) {
      music.play();
      musicBtn.classList.add("active");
      isPlaying = true;
    } else {
      music.pause();
      musicBtn.classList.remove("active");
      isPlaying = false;
    }
  });

});

// Handle star rating
let stars = document.querySelectorAll("#rateStars i");
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener("click", () => {
    selectedRating = parseInt(star.getAttribute("data-value"));
    stars.forEach(s => {
      s.classList.remove("active");
      if(parseInt(s.getAttribute("data-value")) <= selectedRating) {
        s.classList.add("active");
      }
    });
  });
});

// Add comment dynamically
document.getElementById("sendComment").addEventListener("click", () => {
  let name = document.getElementById("commentName").value.trim();
  let text = document.getElementById("commentText").value.trim();

  if(name === "" || text === "" || selectedRating === 0){
    alert("يرجى إدخال الاسم والتعليق وتحديد التقييم");
    return;
  }

  let commentContainer = document.getElementById("comments");

  let commentDiv = document.createElement("div");
  commentDiv.classList.add("comment");

  commentDiv.innerHTML = `
    <div class="comment-header">${name}</div>
    <div class="comment-text">${text}</div>
    <div class="comment-rating">
      ${[1,2,3,4,5].map(i => `<i class="fa-solid fa-star" style="color:${i <= selectedRating ? '#970e55' : '#E83A93'}"></i>`).join('')}
    </div>
    <div class="comment-actions-btns">
      <button class="edit-btn">تعديل</button>
      <button class="delete-btn">حذف</button>
    </div>
  `;

  commentContainer.prepend(commentDiv);

  // Reset inputs
  document.getElementById("commentName").value = "";
  document.getElementById("commentText").value = "";
  selectedRating = 0;
  stars.forEach(s => s.classList.remove("active"));

  // Add delete functionality
  commentDiv.querySelector(".delete-btn").addEventListener("click", () => {
    commentDiv.remove();
  });

  // Add edit functionality
  commentDiv.querySelector(".edit-btn").addEventListener("click", () => {
    let newText = prompt("عدّل تعليقك:", text);
    if(newText !== null) {
      commentDiv.querySelector(".comment-text").textContent = newText;
    }
  });
});

// Close overlay
document.getElementById("closeDetails").addEventListener("click", () => {
  document.getElementById("detailsOverlay").style.display = "none";
});


