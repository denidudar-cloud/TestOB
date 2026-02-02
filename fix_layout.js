(function() {
    function fixEverything() {
        console.log("Fixing layout and images...");

        // 1. Fix Scroll (Enable scrolling on the page)
        document.body.style.overflow = 'visible';
        document.documentElement.style.overflow = 'visible';
        const nuxt = document.getElementById('__nuxt');
        if (nuxt) {
            nuxt.style.overflow = 'visible';
            nuxt.style.height = 'auto';
        }
        const layout = document.getElementById('__layout');
        if (layout) {
            layout.style.overflow = 'visible';
            layout.style.height = 'auto';
        }

        // 2. Fix Image
        const imgFileName = 'Generated Image February 02, 2026 - 10_43AM.png';
        const bannerSlider = document.querySelector('.banner-slider');
        
        if (bannerSlider) {
            // Check for img tag inside
            const imgs = bannerSlider.querySelectorAll('img');
            imgs.forEach(img => {
                // Force replace ALL images in slider with the new one
                img.src = imgFileName;
                img.style.display = 'block'; // Ensure it's visible
                img.style.maxWidth = '100%';
                
                // Also update srcset to ensure high-res displays don't override it
                if (img.srcset) {
                    img.srcset = `${imgFileName} 1x`;
                }
                // Update parent picture sources if any
                const picture = img.closest('picture');
                if (picture) {
                    const sources = picture.querySelectorAll('source');
                    sources.forEach(source => {
                        source.srcset = imgFileName;
                    });
                }
            });

            // If no image found, or to be safe, check if there's a background image that needs fixing
            const slides = bannerSlider.querySelectorAll('div');
            slides.forEach(slide => {
                const style = window.getComputedStyle(slide);
                if (style.backgroundImage && style.backgroundImage !== 'none') {
                    if (style.backgroundImage.includes('url')) {
                        slide.style.backgroundImage = `url('${imgFileName}')`;
                    }
                }
            });
        }

        // 3. Layout Changes
        const homeBanner = document.querySelector('.home-banner');
        if (homeBanner) {
            // Make banner full width
            homeBanner.style.maxWidth = '100%';
            homeBanner.style.width = '100%';
            homeBanner.style.marginLeft = '0';
            homeBanner.style.left = '0';
            homeBanner.style.right = 'auto';
            
            const inner = homeBanner.querySelector('.home-banner__inner');
            if (inner) {
                inner.style.maxWidth = '100%';
                inner.style.marginLeft = '0';
                inner.style.paddingLeft = '0';
                inner.style.display = 'flex';
                inner.style.flexDirection = 'row';
                inner.style.justifyContent = 'space-between'; // Spread them out
                inner.style.alignItems = 'flex-start';

                // Swap blocks: List to the Left, Slider to the Right
                const list = inner.querySelector('.home-banner__list');
                const slider = inner.querySelector('.banner-slider');

                if (list) {
                    // "розмісти цю секцію з лівого краю" (Place on left edge)
                    list.style.order = '0'; 
                    list.style.flexGrow = '1';
                    // User asked to move it more to the left
                    list.style.marginLeft = '-150px'; 
                    list.style.paddingLeft = '0';
                    list.style.marginRight = '20px'; 
                    list.style.float = 'none';
                    list.style.position = 'relative';
                    list.style.left = 'auto';
                    list.style.top = 'auto';
                    
                    // "вирівняй всі елементи по лівому краю" (Align all elements to left)
                    list.style.textAlign = 'left'; 
                    
                    // "збільши зону скролу на всю ширину екрану" (Increase scroll zone to full screen width)
                    list.style.width = '100vw'; // Full viewport width
                    list.style.maxWidth = 'none'; // Unconstrain
                    
                    list.style.height = '100vh'; 
                    list.style.maxHeight = '100vh';
                    list.style.overflowY = 'auto'; // Enable vertical scroll
                    list.style.overflowX = 'hidden';
                }
                
                if (slider) {
                    // Slider to the Right
                    slider.style.order = '1'; 
                    slider.style.flexGrow = '0';
                    slider.style.flexShrink = '0';
                    slider.style.position = 'relative'; 
                    slider.style.left = 'auto';
                    slider.style.bottom = 'auto';
                    slider.style.right = 'auto';
                    slider.style.top = 'auto';
                    slider.style.display = 'block';
                    slider.style.opacity = '1';
                    slider.style.visibility = 'visible'; // Ensure visibility
                    slider.style.width = '590px';
                    slider.style.maxWidth = '50%';
                    slider.style.height = 'auto'; // Allow height to fit content
                    slider.style.zIndex = '10';
                }
            }

             const container = homeBanner.querySelector('.container');
             if (container) {
                 container.style.maxWidth = '100%';
                 container.style.marginLeft = '0';
                 container.style.paddingLeft = '20px'; 
                 container.style.paddingRight = '20px';
             }
        }

        // Align the specific elements user mentioned
        const bannerList = document.querySelector('.home-banner__list');
        if (bannerList) {
             bannerList.style.float = 'none';
             bannerList.style.textAlign = 'left';
             bannerList.style.transition = 'none';
             bannerList.style.animation = 'none';
             
             // Remove animation delay for children
             const listItems = bannerList.querySelectorAll('*');
             listItems.forEach(item => {
                 item.style.transition = 'none';
                 item.style.animation = 'none';
                 item.style.animationDelay = '0s';
                 item.style.animationDuration = '0s';
             });

             // "мені потрібно щоб ця секція була візуально меншою, зменши її на 10%" (Reduce visually by 10%)
             // Previous was 60px or 80px. Let's go with ~54px (90% of 60)
             const links = bannerList.querySelectorAll('.home-banner__link');
             links.forEach(link => {
                 link.style.fontSize = '54px'; 
                 link.style.lineHeight = '1.1';
             });
        }

        // 4. Move Buttons (Revert)
        const getAppButtons = document.querySelector('.get-app-buttons') || document.querySelector('.get-app-button');
        const footerInner = document.querySelector('.home-footer__inner'); 

        // If buttons are in footer, move them back to home-banner__inner
        if (getAppButtons && getAppButtons.parentElement === footerInner) {
            const homeBannerInner = document.querySelector('.home-banner__inner');
            if (homeBannerInner) {
                homeBannerInner.appendChild(getAppButtons);
                
                // Reset styles
                getAppButtons.style.order = ''; // or specific order if needed
                getAppButtons.style.position = '';
                getAppButtons.style.marginTop = '';
                getAppButtons.style.marginLeft = '';
                getAppButtons.style.transform = '';
                
                // Reset inner flex
                 const buttonsInner = getAppButtons.querySelector('.get-app-buttons__inner') || getAppButtons.querySelector('.get-app-button__inner');
                 if (buttonsInner) {
                     buttonsInner.style.flexDirection = ''; 
                     buttonsInner.style.gap = '';
                     buttonsInner.style.display = '';
                     buttonsInner.style.alignItems = '';
                     buttonsInner.style.justifyContent = '';
                 }
            }
        }

        // 5. Ad Section (Vertical Center + No Animation)
        const sliderContainer = document.querySelector('.banner-slider');
        if (sliderContainer) {
             sliderContainer.style.display = 'block';
             sliderContainer.style.visibility = 'visible';
             sliderContainer.style.opacity = '1';
             sliderContainer.style.position = 'relative'; 
             sliderContainer.style.zIndex = '10';
             
             // Center Vertically
             sliderContainer.style.alignSelf = 'center';
             // If parent is not flex, use margin auto for vertical if height is set, or top/transform
             // Assuming parent (.home-banner__inner) is flex as per my previous edit
             
             sliderContainer.style.width = '50%'; 
             sliderContainer.style.maxWidth = '600px'; 
             sliderContainer.style.marginLeft = 'auto'; 
             sliderContainer.style.right = '0';
             
             // Remove Animation
             sliderContainer.style.transition = 'none';
             sliderContainer.style.animation = 'none';
        }
        
        // Remove animations on children
        const sliderAnimated = document.querySelectorAll('.banner-slider *, .banner-slider__slide');
        sliderAnimated.forEach(el => {
            el.style.transition = 'none';
            el.style.animation = 'none';
            el.style.animationDuration = '0s';
            el.style.opacity = '1';
        });

        const adSectionOverlay = document.querySelectorAll('.lazy-image__overlay-div, .lazy-image__overlay');
        adSectionOverlay.forEach(el => {
            el.style.display = 'block';
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.backgroundColor = 'transparent'; 
            el.style.width = '100%';
            el.style.height = '100%';
        });
        
        // Ensure image visibility
        const sliderImgs = document.querySelectorAll('.banner-slider img, .banner-slider .base-image');
        sliderImgs.forEach(img => {
            img.style.display = 'block';
            img.style.visibility = 'visible';
            img.style.opacity = '1';
            img.style.zIndex = '100';
            // If it's a div acting as image
            if (img.tagName === 'DIV') {
                img.style.height = '100%';
                img.style.width = '100%';
            }
        });
        
        // Force the first slide to be visible if all are hidden
        const slides = document.querySelectorAll('.banner-slider__slide');
        let anyVisible = false;
        slides.forEach(slide => {
             if (slide.style.display !== 'none') anyVisible = true;
        });
        
        if (!anyVisible && slides.length > 0) {
            slides[0].style.display = 'block';
            slides[0].style.opacity = '1';
        }
        // Global scroll hijacking to scroll the list
        // "зроби так щоб незалежно в якій частині екрану ти скролив, скролився цей компонент"
        const scrollList = document.querySelector('.home-banner__list');
        if (scrollList) {
            if (!window._scrollHijackAttached) {
                window._scrollHijackAttached = true;
                
                // Disable default scroll on body/html
                document.body.style.overflow = 'hidden';
                document.documentElement.style.overflow = 'hidden';
                
                // Add wheel listener
                window.addEventListener('wheel', (e) => {
                    const list = document.querySelector('.home-banner__list');
                    if (list) {
                        list.scrollTop += e.deltaY;
                        // Prevent default page scroll (although overflow hidden usually handles it)
                        e.preventDefault();
                    }
                }, { passive: false });
                
                // Handle Touch Events for mobile
                let touchStartY = 0;
                window.addEventListener('touchstart', (e) => {
                    touchStartY = e.touches[0].clientY;
                }, { passive: false });
                
                window.addEventListener('touchmove', (e) => {
                     const list = document.querySelector('.home-banner__list');
                     if (list) {
                         const touchY = e.touches[0].clientY;
                         const deltaY = touchStartY - touchY;
                         list.scrollTop += deltaY;
                         touchStartY = touchY;
                         e.preventDefault();
                     }
                }, { passive: false });
            }
        }
    }

    // Run periodically to handle Nuxt hydration/changes
    setInterval(fixEverything, 1000);
    // Also run immediately
    fixEverything();
    // And on load
    window.addEventListener('load', fixEverything);
})();
