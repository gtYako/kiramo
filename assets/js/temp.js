
    document.addEventListener('DOMContentLoaded', () => {
      const menuLinks = document.querySelectorAll('.db-menu a');
      const sections = document.querySelectorAll('.db-section');

      menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          menuLinks.forEach(l => l.classList.remove('active'));
          sections.forEach(s => s.classList.remove('active'));
          link.classList.add('active');
          const targetId = link.getAttribute('data-target');
          if (targetId) document.getElementById(targetId).classList.add('active');
        });
      });

      const toast = document.getElementById('toast');
      const showToast = (msg, isError = false) => {
        if(!toast) return;
        toast.textContent = msg;
        toast.style.background = isError ? '#ff4757' : '#2ed573';
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 3000);
      };

      const actionBtns = document.querySelectorAll('.db-action-btn');
      actionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          const container = btn.closest('.db-settings-group') || btn.closest('.db-banner');
          if (container) {
            const inputs = container.querySelectorAll('input:not([type="file"])');
            let allValid = true;
            inputs.forEach(input => {
              if(input.value.trim() === '') {
                allValid = false;
                input.classList.add('error');
              } else {
                input.classList.remove('error');
              }
              input.addEventListener('input', () => input.classList.remove('error'), {once:true});
            });

            if(!allValid) {
              showToast('Пожалуйста, заполните все обязательные поля', true);
              return;
            }
          }
          showToast('Действие успешно выполнено!');
        });
      });

      const aRange = document.getElementById('analytics-range');
      if (aRange) {
        aRange.addEventListener('change', (e) => {
          const val = e.target.value;
          const statVals = document.querySelectorAll('.db-stat-card .val');
          const bars = document.querySelectorAll('.mock-bar');
          
          if (val.includes('30')) {
             statVals[0].textContent = '14,582';
             statVals[1].textContent = '8,241';
             statVals[2].textContent = '56.5%';
             const h = [30, 45, 60, 90, 75, 50, 65];
             const t = ['2.1k','3.5k','5.0k','8.2k','6.1k','4.2k','5.5k'];
             bars.forEach((b,i) => { b.style.height = h[i]+'%'; b.setAttribute('data-val', t[i]); });
          } else if (val.includes('7')) {
             statVals[0].textContent = '3,215';
             statVals[1].textContent = '1,104';
             statVals[2].textContent = '48.1%';
             const h = [15, 25, 40, 70, 50, 30, 80];
             const t = ['400','750','1.2k','2.1k','1.5k','900','2.5k'];
             bars.forEach((b,i) => { b.style.height = h[i]+'%'; b.setAttribute('data-val', t[i]); });
          } else {
             statVals[0].textContent = '148,930';
             statVals[1].textContent = '95,120';
             statVals[2].textContent = '61.2%';
             const h = [60, 55, 65, 100, 85, 75, 95];
             const t = ['15k','14k','18k','25k','22k','19k','24k'];
             bars.forEach((b,i) => { b.style.height = h[i]+'%'; b.setAttribute('data-val', t[i]); });
          }
        });
      }

        
        const copyBtns = document.querySelectorAll('.btn-copy-link');
        copyBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            const link = btn.getAttribute('data-link');
            if(link) {
              navigator.clipboard.writeText(link).then(() => {
                showToast('Ссылка скопирована!');
              }).catch(() => {
                showToast('Ошибка при копировании', true);
              });
            }
          });
        });

        
        const statBtns = document.querySelectorAll('.btn-show-stats');
        const modalOverlay = document.getElementById('modalOverlay');
        const statsModal = document.getElementById('statsModal');
        const closeModalBtn = document.querySelectorAll('.close-modal');

        const closeAllModals = () => {
          if (modalOverlay) {
             modalOverlay.classList.remove('active');
             document.querySelectorAll('.modal-window').forEach(m => m.classList.remove('active'));
          }
        };

        statBtns.forEach(btn => {
          btn.addEventListener('click', () => {
             if (modalOverlay && statsModal) {
               modalOverlay.classList.add('active');
               statsModal.classList.add('active');
             }
          });
        });

        if (closeModalBtn) closeModalBtn.forEach(btn => btn.addEventListener('click', closeAllModals));
        if (modalOverlay) modalOverlay.addEventListener('click', (e) => {
          if (e.target === modalOverlay) closeAllModals();
        });
      });
    
