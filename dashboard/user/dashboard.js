// Dashboard User Voting System
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const votingStatus = document.getElementById('votingStatus');
    const voteButtons = document.querySelectorAll('.btn-vote');
    const confirmationModal = document.getElementById('confirmationModal');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelVoteBtn = document.getElementById('cancelVote');
    const confirmVoteBtn = document.getElementById('confirmVote');
    const closeSuccessBtn = document.getElementById('closeSuccess');
    const logoutBtn = document.getElementById('logoutBtn');
    const selectedCandidateInfo = document.getElementById('selectedCandidateInfo');
    const name = sessionStorage.getItem("user-name");
    const nim = sessionStorage.getItem("user-nim");
    
    let selectedCandidate = null;

    // Check if user has already voted
    const hasVoted = localStorage.getItem('hasVoted') === 'true';
    const votedFor = localStorage.getItem('votedFor');

    if (hasVoted) {
        updateVotingStatus(true, votedFor);
        disableVoteButtons();
    }

    // Update voting status display
    function updateVotingStatus(voted = false, candidateId = null) {
        if (voted) {
            votingStatus.innerHTML = '<i class="fas fa-check-circle"></i> Sudah Memilih';
            votingStatus.style.color = '#38a169';

            const votedCard = document.querySelector(`.candidate-voting-card[data-id="${candidateId}"]`);
            if (votedCard) {
                votedCard.classList.add('voted');
                const btn = votedCard.querySelector('.btn-vote');
                btn.innerHTML = '<i class="fas fa-check"></i> Telah Dipilih';
                btn.classList.add('btn-success');
                btn.disabled = true;
            }
        } else {
            votingStatus.textContent = 'Belum Memilih';
            votingStatus.style.color = '#e53e3e';
        }
    }

    // Disable all vote buttons
    function disableVoteButtons() {
        voteButtons.forEach(btn => {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-lock"></i> Sudah Memilih';
            btn.classList.add('btn-secondary');
        });
    }

    // Vote button click handler
    voteButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (hasVoted) {
                alert('Anda sudah menggunakan hak pilih.');
                return;
            }

            selectedCandidate = this.getAttribute('data-candidate');
            const card = this.closest('.candidate-voting-card');

            const name = card.querySelector('h3').textContent;
            const nim = card.querySelector('.candidate-nim').textContent;
            const vision = card.querySelector('.candidate-vision p').textContent;

            selectedCandidateInfo.innerHTML = `
                <div class="selected-candidate-card">
                    <div class="candidate-number">${selectedCandidate}</div>
                    <h4>${name}</h4>
                    <p class="selected-nim">${nim}</p>
                    <p class="selected-vision">${vision}</p>
                </div>
            `;

            confirmationModal.style.display = 'flex';
        });
    });

    function closeModal() {
        confirmationModal.style.display = 'none';
        selectedCandidate = null;
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelVoteBtn.addEventListener('click', closeModal);

    // Confirm vote
    confirmVoteBtn.addEventListener('click', function() {
        if (!selectedCandidate) return;

        localStorage.setItem('hasVoted', 'true');
        localStorage.setItem('votedFor', selectedCandidate);

        updateVotingStatus(true, selectedCandidate);
        disableVoteButtons();

        closeModal();

        setTimeout(() => {
            successModal.style.display = 'flex';
        }, 300);
    });

    closeSuccessBtn.addEventListener('click', function() {
        successModal.style.display = 'none';
    });

    // Logout
// Fungsi Logout
    logoutBtn.addEventListener("click", function () {
    fetch("logout.php", {
        method: "POST"
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "logout_success") {

            sessionStorage.clear();

            // Redirect ke halaman utama
            window.location.href = "../../index.html";
        } else {
            alert("Logout gagal");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Terjadi kesalahan saat logout");
    });
    });



    // === COUNTDOWN TIMER FIXED ===
    function updateCountdown() {
        const countdownElement = document.getElementById('countdown');
        if (!countdownElement) return;

        const electionEnd = new Date('May 15, 2026 23:59:00').getTime();

        function tick() {
            const now = new Date().getTime();
            const diff = electionEnd - now;

            if (diff <= 0) {
                countdownElement.textContent = 'Voting Ditutup';
                disableVoteButtons();
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            countdownElement.textContent =
                `${hours.toString().padStart(2, '0')}:` +
                `${minutes.toString().padStart(2, '0')}:` +
                `${seconds.toString().padStart(2, '0')}`;
        }

        tick();
        setInterval(tick, 1000);
    }

    updateCountdown();
});
