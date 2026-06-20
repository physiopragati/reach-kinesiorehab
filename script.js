/**
 * Kinesio Rehab Physiotherapy & Chiropractic Clinic
 * Shared Interactivity & Printing Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const shareBtnSidebar = document.getElementById('share-btn-sidebar');
  const shareBtnBottom = document.getElementById('share-btn-bottom');
  const printBtn = document.getElementById('btn-print-flyer');

  const handleShare = async (e) => {
    e.preventDefault();
    // Sanitize share URL to clean path without hash anchors or query parameters
    const shareUrl = window.location.origin + window.location.pathname;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Kinesio Rehab Clinic - Simple Walking Guide',
          text: 'Scrollable step-by-step visual walking directions to find Kinesio Rehab clinic in Arcadia Market, Gurugram.',
          url: shareUrl
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to Clipboard
      copyTextToClipboard(shareUrl);
    }
  };

  if (shareBtnSidebar) {
    shareBtnSidebar.addEventListener('click', handleShare);
  }
  if (shareBtnBottom) {
    shareBtnBottom.addEventListener('click', handleShare);
  }

  // Print Flyer Binding (for flyer.html)
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Scrolling progress bar indicator (for index.html on mobile)
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });

  // Clipboard copy fallback
  function copyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        showToast('Link copied to clipboard!');
      } else {
        showToast('Failed to copy link.');
      }
    } catch (err) {
      showToast('Error copying link.');
    }
    
    document.body.removeChild(textArea);
  }

  // Toast Notification
  function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = 'rgba(15, 51, 33, 0.95)';
    toast.style.color = '#f3f4f6';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '30px';
    toast.style.fontSize = '0.85rem';
    toast.style.fontWeight = '700';
    toast.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
    toast.style.zIndex = '9999';
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.opacity = '0';
    
    document.body.appendChild(toast);
    
    // Fade in
    setTimeout(() => {
      toast.style.opacity = '1';
    }, 10);
    
    // Fade out and remove
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 2500);
  }
});
