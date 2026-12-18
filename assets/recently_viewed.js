// ---- Recently Viewed Products (Unified Dawn Card & Carousel) ----

const RECENTLY_VIEWED_VERSION = "6";

if (localStorage.getItem("rv_version") !== RECENTLY_VIEWED_VERSION) {
  localStorage.removeItem("viewed_products");
  localStorage.setItem("rv_version", RECENTLY_VIEWED_VERSION);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", function () {
  if (!window.currentProduct || !window.currentProduct.handle) return;

  let viewedProducts = [];
  try {
    viewedProducts = JSON.parse(localStorage.getItem("viewed_products")) || [];
  } catch (e) {
    viewedProducts = [];
  }

  viewedProducts = viewedProducts.filter(
    (p) => p && p.handle && p.handle !== window.currentProduct.handle
  );

  viewedProducts.unshift(window.currentProduct);
  viewedProducts = viewedProducts.slice(0, 10);

  localStorage.setItem("viewed_products", JSON.stringify(viewedProducts));
  renderRecentlyViewed(viewedProducts);
});

function renderRecentlyViewed(viewedProducts) {
  const section = document.getElementById("recently-viewed-section");
  const container =
    document.querySelector("[data-recently-viewed-list]") ||
    document.getElementById("recently-viewed-list");
  const sliderEl = document.querySelector("[data-recently-viewed-slider]");

  if (!section || !container) return;

  if (!viewedProducts || viewedProducts.length === 0) {
    section.style.display = "none";
    return;
  }

  const sectionId = container.dataset.sectionId || "recently-viewed";
  section.style.display = "block";

  container.innerHTML = viewedProducts
    .map((product, index) => {
      const safeTitle = escapeHtml(product.title);
      const safeVendor = escapeHtml(product.vendor);
      const safeUrl = escapeHtml(product.url);
      const safePrice = escapeHtml(String(product.price || "").replace(/\.00$/, ""));
      const hasPrimaryImage =
        Boolean(product.image) && !String(product.image).includes("Liquid error");
      const hasSecondaryImage =
        Boolean(product.image2) && !String(product.image2).includes("Liquid error");

      return `
        <li id="Slide-${sectionId}-${index + 1}" class="grid__item slider__slide">
          <div class="card-wrapper product-card-wrapper">
            <div class="card card--standard card--media" style="--ratio-percent: 125%;">
              <div class="card__inner color-background-1 gradient ratio" style="--ratio-percent: 125%;">
                ${
                  hasPrimaryImage
                    ? `<a href="${safeUrl}" class="product-card__image-link" aria-label="${safeTitle}">
                        <div class="card__media">
                          <div class="media media--transparent media--hover-effect">
                            <img
                              src="${escapeHtml(product.image)}"
                              alt="${safeTitle}"
                              class="motion-reduce"
                              loading="lazy"
                              decoding="async"
                            >
                            ${
                              hasSecondaryImage
                                ? `<img
                                    src="${escapeHtml(product.image2)}"
                                    alt=""
                                    class="motion-reduce"
                                    loading="lazy"
                                    decoding="async"
                                  >`
                                : ""
                            }
                          </div>
                        </div>
                      </a>`
                    : ""
                }
              </div>
              <div class="card__content">
                <div class="card__information">
                  <h3 class="card__heading h5">
                    ${safeVendor ? `<a href="${safeUrl}" class="text_vendor">${safeVendor}</a>` : ""}
                    <a href="${safeUrl}" class="full-unstyled-link">${safeTitle.toUpperCase()}</a>
                  </h3>
                  <div class="card-information">
                    <div class="price">
                      <div class="price__container">
                        <div class="price__regular">
                          <span class="price-item price-item--regular">${safePrice}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  container.scrollLeft = 0;

  if (sliderEl && typeof sliderEl.resetPages === "function") {
    requestAnimationFrame(() => sliderEl.resetPages());
  }
}
