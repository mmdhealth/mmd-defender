// Mobile menu functionality
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
    menuBtn.classList.toggle('active');
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
    menuBtn.classList.remove('active');
}

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set default page
    showPage('dashboard');
    
    // Update team readiness percentage with dynamic color
    const teamReadinessElement = document.querySelector('.readiness-score');
    if (teamReadinessElement) {
        const teamReadiness = 74; // Current team readiness percentage
        teamReadinessElement.textContent = teamReadiness + '%';
        
        // Set gradient background based on team readiness level
        if (teamReadiness >= 70) {
            // Green gradient for ready team
            teamReadinessElement.style.background = 'linear-gradient(135deg, #CAD784 0%, #A8D46A 50%, #CAD784 100%)';
            teamReadinessElement.style.backgroundClip = 'text';
            teamReadinessElement.style.webkitBackgroundClip = 'text';
            teamReadinessElement.style.webkitTextFillColor = 'transparent';
            // Green background tint
            teamReadinessElement.style.setProperty('--bg-tint', 'rgba(202, 215, 132, 0.1)');
            teamReadinessElement.style.setProperty('--border-tint', 'rgba(202, 215, 132, 0.2)');
        } else if (teamReadiness >= 40) {
            // Yellow gradient for limited readiness
            teamReadinessElement.style.background = 'linear-gradient(135deg, #C5A945 0%, #FFD700 50%, #C5A945 100%)';
            teamReadinessElement.style.backgroundClip = 'text';
            teamReadinessElement.style.webkitBackgroundClip = 'text';
            teamReadinessElement.style.webkitTextFillColor = 'transparent';
            // Yellow background tint
            teamReadinessElement.style.setProperty('--bg-tint', 'rgba(197, 169, 69, 0.1)');
            teamReadinessElement.style.setProperty('--border-tint', 'rgba(197, 169, 69, 0.2)');
        } else {
            // Red gradient for not ready team
            teamReadinessElement.style.background = 'linear-gradient(135deg, #D35400 0%, #E74C3C 50%, #D35400 100%)';
            teamReadinessElement.style.backgroundClip = 'text';
            teamReadinessElement.style.webkitBackgroundClip = 'text';
            teamReadinessElement.style.webkitTextFillColor = 'transparent';
            // Red background tint
            teamReadinessElement.style.setProperty('--bg-tint', 'rgba(211, 84, 0, 0.1)');
            teamReadinessElement.style.setProperty('--border-tint', 'rgba(211, 84, 0, 0.2)');
        }
    }
    
    // Add click event listeners to navigation links
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Update active navigation state
            document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu when navigating
            closeMobileMenu();
        });
    });
    
    // Handle chat input
    const chatInput = document.querySelector('.chat-input');
    const sendButton = document.querySelector('.send-button');
    
    if (chatInput && sendButton) {
        sendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Handle search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', filterMembers);
    }
    
    // Handle filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isCurrentlyActive = this.classList.contains('active');
            
            if (isCurrentlyActive) {
                // If already active, deactivate it
                this.classList.remove('active');
                showAllMembers();
            } else {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Apply filter - use data-translate attribute or fallback to textContent
            const filterType = this.getAttribute('data-translate') || this.textContent.toLowerCase();
            applyFilter(filterType);
            }
        });
    });
});

// Function to show different pages
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show the selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
}

// Function to show member profile
function showProfile(memberId) {
    console.log('showProfile called with memberId:', memberId);
    
    showPage('profile');
    
    // Update navigation to show profile is active
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    // Wait for page to be fully loaded and active
    const waitForProfilePage = () => {
        const profilePage = document.getElementById('profile');
        if (profilePage && profilePage.classList.contains('active')) {
            console.log('Profile page is now active, updating content for:', memberId);
    updateProfileContent(memberId);
        } else {
            console.log('Profile page not yet active, waiting...');
            setTimeout(waitForProfilePage, 50);
        }
    };
    
    // Start waiting for the profile page
    setTimeout(waitForProfilePage, 50);
}

// Function to update profile content based on member ID
function updateProfileContent(memberId) {
    const memberData = {
        'jesper': {
            name: 'Jesper Svensson',
            rank: 'Sergeant',
            role: 'Sergeant',
            readiness: 87,
            physicalFitness: 25,
            mentalAlertness: 45,
            equipmentStatus: 60,
            trainingCompletion: 35,
            teamCoordination: 40,
            missionKnowledge: 55,
            weaponProficiency: 'Expert',
            combatExperience: '8 years',
            specialization: 'Urban Warfare',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Top Secret',
            bloodType: 'O+',
            allergies: 'None',
            lastMedical: '1 week ago',
            fitnessScore: '85/100',
            restStatus: 'Well Rested',
            heartRate: '62 bpm',
            bloodPressure: '118/78',
            hydration: 'Optimal',
            sleepHours: '8.0h',
            stressLevel: 'Low',
            primaryWeapon: 'AK5C - 95%',
            secondaryWeapon: 'Pistol 88 - 100%',
            bodyArmor: 'Needs Repair',
            communications: 'Operational',
            ammunition: 'Full Load'
        },
        'karlsson': {
            name: 'Marcus Karlsson',
            rank: 'Sergeant',
            role: 'Medic',
            readiness: 92,
            physicalFitness: 78,
            mentalAlertness: 95,
            equipmentStatus: 88,
            trainingCompletion: 92,
            teamCoordination: 85,
            missionKnowledge: 90,
            weaponProficiency: 'Advanced',
            combatExperience: '5 years',
            specialization: 'Combat Medicine',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Secret',
            bloodType: 'A-',
            allergies: 'Penicillin',
            lastMedical: '2 days ago',
            fitnessScore: '92/100',
            restStatus: 'Well Rested',
            heartRate: '58 bpm',
            bloodPressure: '115/75',
            hydration: 'Optimal',
            sleepHours: '7.5h',
            stressLevel: 'Low',
            primaryWeapon: 'AK5C - 100%',
            secondaryWeapon: 'Pistol 88 - 95%',
            bodyArmor: 'Operational',
            communications: 'Operational',
            ammunition: 'Full Load'
        },
        'lindgren': {
            name: 'Anders Lindgren',
            rank: 'Sergeant',
            role: 'Rifleman',
            readiness: 37,
            physicalFitness: 15,
            mentalAlertness: 65,
            equipmentStatus: 45,
            trainingCompletion: 28,
            teamCoordination: 35,
            missionKnowledge: 42,
            weaponProficiency: 'Basic',
            combatExperience: '2 years',
            specialization: 'Infantry Operations',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Confidential',
            bloodType: 'B+',
            allergies: 'None',
            lastMedical: '3 weeks ago',
            fitnessScore: '45/100',
            restStatus: 'Fatigued',
            heartRate: '78 bpm',
            bloodPressure: '135/85',
            hydration: 'Dehydrated',
            sleepHours: '4.5h',
            stressLevel: 'High',
            primaryWeapon: 'AK5C - 60%',
            secondaryWeapon: 'Pistol 88 - 75%',
            bodyArmor: 'Needs Replacement',
            communications: 'Limited',
            ammunition: 'Partial Load'
        },
        'andersson': {
            name: 'Sofia Andersson',
            rank: 'Corporal',
            role: 'Engineer',
            readiness: 89,
            physicalFitness: 82,
            mentalAlertness: 95,
            equipmentStatus: 92,
            trainingCompletion: 88,
            teamCoordination: 75,
            missionKnowledge: 85,
            weaponProficiency: 'Advanced',
            combatExperience: '4 years',
            specialization: 'Explosive Ordnance Disposal',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Secret',
            bloodType: 'A+',
            allergies: 'None',
            lastMedical: '1 week ago',
            fitnessScore: '88/100',
            restStatus: 'Well Rested',
            heartRate: '64 bpm',
            bloodPressure: '122/80',
            hydration: 'Optimal',
            sleepHours: '7.8h',
            stressLevel: 'Low',
            primaryWeapon: 'AK5C - 95%',
            secondaryWeapon: 'Pistol 88 - 100%',
            bodyArmor: 'Operational',
            communications: 'Operational',
            ammunition: 'Full Load'
        },
        'eriksson': {
            name: 'Maria Eriksson',
            rank: 'Sergeant',
            role: 'Sniper',
            readiness: 35,
            physicalFitness: 25,
            mentalAlertness: 40,
            equipmentStatus: 30,
            trainingCompletion: 20,
            teamCoordination: 35,
            missionKnowledge: 45,
            weaponProficiency: 'Expert',
            combatExperience: '6 years',
            specialization: 'Long Range Precision',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Top Secret',
            bloodType: 'O-',
            allergies: 'None',
            lastMedical: '5 days ago',
            fitnessScore: '35/100',
            restStatus: 'Fatigued',
            heartRate: '82 bpm',
            bloodPressure: '140/90',
            hydration: 'Dehydrated',
            sleepHours: '3.2h',
            stressLevel: 'High',
            primaryWeapon: 'PSG 90 - 60%',
            secondaryWeapon: 'Pistol 88 - 70%',
            bodyArmor: 'Needs Repair',
            communications: 'Limited',
            ammunition: 'Partial Load'
        },
        'gustafsson': {
            name: 'Karin Gustafsson',
            rank: 'Private',
            role: 'Communications',
            readiness: 68,
            physicalFitness: 70,
            mentalAlertness: 85,
            equipmentStatus: 75,
            trainingCompletion: 65,
            teamCoordination: 90,
            missionKnowledge: 78,
            weaponProficiency: 'Intermediate',
            combatExperience: '1 year',
            specialization: 'Radio Communications',
            lastMission: 'Operation Shield 3 days ago',
            clearanceLevel: 'Confidential',
            bloodType: 'AB+',
            allergies: 'Shellfish',
            lastMedical: '2 weeks ago',
            fitnessScore: '72/100',
            restStatus: 'Well Rested',
            heartRate: '68 bpm',
            bloodPressure: '125/82',
            hydration: 'Good',
            sleepHours: '6.8h',
            stressLevel: 'Moderate',
            primaryWeapon: 'AK5C - 80%',
            secondaryWeapon: 'Pistol 88 - 85%',
            bodyArmor: 'Operational',
            communications: 'Operational',
            ammunition: 'Full Load'
        }
    };
    
    const member = memberData[memberId];
    if (!member) {
        console.error('Member not found:', memberId);
        return;
    }
    console.log('Member data retrieved:', member);
    console.log('Member ID:', memberId);
    console.log('Available member IDs:', Object.keys(memberData));
    
    // Update header information
    console.log('Updating header for member:', member.name, member.rank, member.role);
    
    // Only target elements within the profile page
    const profilePage = document.getElementById('profile');
    if (!profilePage) {
        console.error('Profile page not found!');
        return;
    }
    
    const nameElement = profilePage.querySelector('.page-header .user-info h2');
    const roleElement = profilePage.querySelector('.page-header .role');
    const avatarElement = profilePage.querySelector('.page-header .user-avatar span');
    
    console.log('Found elements:', { nameElement, roleElement, avatarElement });
    
    if (nameElement) {
        nameElement.textContent = member.name;
        console.log('Updated name to:', member.name);
    } else {
        console.error('Name element not found!');
    }
    
    if (roleElement) {
        // Set the role with data-translate attribute for proper translation
        roleElement.setAttribute('data-translate', member.role.toLowerCase());
        // Apply current language translation immediately
        const currentLang = getCurrentLanguage();
        if (translations[currentLang] && translations[currentLang][member.role.toLowerCase()]) {
            roleElement.textContent = translations[currentLang][member.role.toLowerCase()];
        } else {
            roleElement.textContent = member.role;
        }
        console.log('Updated role to:', member.role);
    } else {
        console.error('Role element not found!');
    }
    
    // Keep avatar as "JS" (Jesper's initials) regardless of member
    if (avatarElement) {
        avatarElement.textContent = 'JS';
        console.log('Avatar kept as JS (Jesper\'s account)');
    } else {
        console.error('Avatar element not found!');
    }
    
    // Update date to current date with proper language formatting
    const currentLang = getCurrentLanguage();
    updateDateFormat(currentLang);
    
    // Update readiness score with dynamic color
    const readinessScore = profilePage.querySelector('.readiness-score.large');
    if (readinessScore) {
        readinessScore.textContent = member.readiness + '%';
        
        // Set gradient background based on readiness level
        if (member.readiness >= 70) {
            // Green gradient for ready members
            readinessScore.style.background = 'linear-gradient(135deg, #CAD784 0%, #A8D46A 50%, #CAD784 100%)';
            readinessScore.style.backgroundClip = 'text';
            readinessScore.style.webkitBackgroundClip = 'text';
            readinessScore.style.webkitTextFillColor = 'transparent';
            // Green background tint
            readinessScore.style.setProperty('--bg-tint', 'rgba(202, 215, 132, 0.1)');
            readinessScore.style.setProperty('--border-tint', 'rgba(202, 215, 132, 0.2)');
        } else if (member.readiness >= 40) {
            // Yellow gradient for limited readiness
            readinessScore.style.background = 'linear-gradient(135deg, #C5A945 0%, #FFD700 50%, #C5A945 100%)';
            readinessScore.style.backgroundClip = 'text';
            readinessScore.style.webkitBackgroundClip = 'text';
            readinessScore.style.webkitTextFillColor = 'transparent';
            // Yellow background tint
            readinessScore.style.setProperty('--bg-tint', 'rgba(197, 169, 69, 0.1)');
            readinessScore.style.setProperty('--border-tint', 'rgba(197, 169, 69, 0.2)');
        } else {
            // Red gradient for not ready members
            readinessScore.style.background = 'linear-gradient(135deg, #D35400 0%, #E74C3C 50%, #D35400 100%)';
            readinessScore.style.backgroundClip = 'text';
            readinessScore.style.webkitBackgroundClip = 'text';
            readinessScore.style.webkitTextFillColor = 'transparent';
            // Red background tint
            readinessScore.style.setProperty('--bg-tint', 'rgba(211, 84, 0, 0.1)');
            readinessScore.style.setProperty('--border-tint', 'rgba(211, 84, 0, 0.2)');
        }
        
        console.log('Updated readiness score to:', member.readiness + '%');
    }
    
    // Update personal metrics with dynamic colors
    const metrics = profilePage.querySelectorAll('.personal-metrics .metric');
    
    // Helper function to get color based on percentage
    function getProgressColor(percentage) {
        if (percentage >= 70) return '#CAD784'; // Green
        if (percentage >= 40) return '#C5A945'; // Yellow
        return '#D35400'; // Red
    }
    
    // Physical Fitness
    metrics[0].querySelector('.progress-fill').style.width = member.physicalFitness + '%';
    metrics[0].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.physicalFitness);
    metrics[0].querySelector('.percentage').textContent = member.physicalFitness + '%';
    
    // Mental Alertness
    metrics[1].querySelector('.progress-fill').style.width = member.mentalAlertness + '%';
    metrics[1].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.mentalAlertness);
    metrics[1].querySelector('.percentage').textContent = member.mentalAlertness + '%';
    
    // Equipment Status
    metrics[2].querySelector('.progress-fill').style.width = member.equipmentStatus + '%';
    metrics[2].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.equipmentStatus);
    metrics[2].querySelector('.percentage').textContent = member.equipmentStatus + '%';
    
    // Training Completion
    metrics[3].querySelector('.progress-fill').style.width = member.trainingCompletion + '%';
    metrics[3].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.trainingCompletion);
    metrics[3].querySelector('.percentage').textContent = member.trainingCompletion + '%';
    
    // Team Coordination
    metrics[4].querySelector('.progress-fill').style.width = member.teamCoordination + '%';
    metrics[4].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.teamCoordination);
    metrics[4].querySelector('.percentage').textContent = member.teamCoordination + '%';
    
    // Mission Knowledge
    metrics[5].querySelector('.progress-fill').style.width = member.missionKnowledge + '%';
    metrics[5].querySelector('.progress-fill').style.backgroundColor = getProgressColor(member.missionKnowledge);
    metrics[5].querySelector('.percentage').textContent = member.missionKnowledge + '%';
    
    // Update operational details
    const operationalDetails = profilePage.querySelectorAll('.operational-details-card .detail-item .value');
    if (operationalDetails.length > 0) {
    operationalDetails[0].textContent = translateValue(member.rank);
    const statusText = member.readiness >= 70 ? 'Ready' : member.readiness >= 40 ? 'Limited' : 'Not Ready';
    operationalDetails[1].textContent = translateValue(statusText);
    operationalDetails[1].className = 'value ' + (member.readiness >= 70 ? 'ready' : member.readiness >= 40 ? 'warning' : 'urgent');
        console.log('Updated operational details');
    }
    
    // Update tactical readiness
    const tacticalDetails = profilePage.querySelectorAll('.tactical-readiness-card .detail-item .value');
    if (tacticalDetails.length > 0) {
    tacticalDetails[0].textContent = translateValue(member.weaponProficiency);
    tacticalDetails[1].textContent = translateValue(member.combatExperience);
    tacticalDetails[2].textContent = translateValue(member.specialization);
    tacticalDetails[3].textContent = translateValue(member.lastMission);
    tacticalDetails[4].textContent = translateValue(member.clearanceLevel);
        console.log('Updated tactical readiness');
    }
    
    // Update medical & physical
    const medicalDetails = profilePage.querySelectorAll('.medical-physical-card .detail-item .value');
    if (medicalDetails.length > 0) {
    medicalDetails[0].textContent = translateValue(member.bloodType);
    medicalDetails[1].textContent = translateValue(member.allergies);
    medicalDetails[2].textContent = translateValue(member.lastMedical);
    medicalDetails[3].textContent = member.fitnessScore;
        
        // Rest Status with color
    medicalDetails[4].textContent = translateValue(member.restStatus);
        if (member.restStatus === 'Well Rested') {
            medicalDetails[4].className = 'value ready';
        } else if (member.restStatus === 'Fatigued') {
            medicalDetails[4].className = 'value urgent';
        } else {
            medicalDetails[4].className = 'value warning';
        }
        
        // New medical fields
        medicalDetails[5].textContent = member.heartRate;
        medicalDetails[6].textContent = member.bloodPressure;
        medicalDetails[7].textContent = member.hydration;
        medicalDetails[8].textContent = member.sleepHours;
        medicalDetails[9].textContent = member.stressLevel;
        
        console.log('Updated medical & physical');
    }
    
    // Update equipment & logistics with status colors
    const equipmentDetails = profilePage.querySelectorAll('.equipment-logistics-card .detail-item .value');
    if (equipmentDetails.length > 0) {
    equipmentDetails[0].textContent = translateValue(member.primaryWeapon);
    equipmentDetails[1].textContent = translateValue(member.secondaryWeapon);
        
        // Body Armor with status color
    equipmentDetails[2].textContent = translateValue(member.bodyArmor);
        if (member.bodyArmor.includes('Needs') || member.bodyArmor.includes('Replacement')) {
            equipmentDetails[2].className = 'value urgent';
        } else {
            equipmentDetails[2].className = 'value ready';
        }
        
        // Communications with status color
    equipmentDetails[3].textContent = translateValue(member.communications);
        if (member.communications === 'Limited') {
            equipmentDetails[3].className = 'value warning';
        } else {
            equipmentDetails[3].className = 'value ready';
        }
        
    equipmentDetails[4].textContent = translateValue(member.ammunition);
        console.log('Updated equipment & logistics');
    }
}

// Function to return to dashboard
function showDashboard() {
    showPage('dashboard');
    
    // Update navigation to show dashboard is active
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === 'dashboard') {
            link.classList.add('active');
        }
    });
}

// Function to send chat message
function sendMessage() {
    const chatInput = document.querySelector('.chat-input');
    const message = chatInput.value.trim();
    
    if (message) {
        // Create new message element
        const chatContainer = document.querySelector('.chat-container');
        const messageElement = document.createElement('div');
        messageElement.className = 'chat-message user';
        
        messageElement.innerHTML = `
            <div class="message-header">
                <div class="message-avatar">
                    <div class="user-avatar" style="width: 24px; height: 24px; font-size: 12px;">
                        <span>JS</span>
                    </div>
                </div>
                <div class="message-info">
                    <span class="message-author">Jesper Svensson</span>
                    <span class="message-time">Just now</span>
                </div>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
        
        // Add message to chat
        chatContainer.appendChild(messageElement);
        
        // Clear input
        chatInput.value = '';
        
        // Scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        // Simulate AI response after a short delay
        setTimeout(() => {
            const aiResponse = document.createElement('div');
            aiResponse.className = 'chat-message gpt';
            
            aiResponse.innerHTML = `
                <div class="message-header">
                    <div class="message-avatar">
                        <img src="Icons/hugeicons_ai-brain-04.png" alt="MMD Defender GPT" class="gpt-avatar">
                    </div>
                    <div class="message-info">
                        <span class="message-author">MMD Defender GPT</span>
                        <span class="message-time">Just now</span>
                    </div>
                </div>
                <div class="message-content">
                    <p>I understand your message: "${message}". How can I assist you further with your mission requirements?</p>
                </div>
            `;
            
            chatContainer.appendChild(aiResponse);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }, 1000);
    }
}

// Function to filter team members
function filterMembers() {
    const searchTerm = document.querySelector('.search-input').value.toLowerCase();
    const members = document.querySelectorAll('.member');
    const memberList = document.querySelector('.member-list');
    
    // Remove existing "no members" message
    const existingMessage = memberList.querySelector('.no-members-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    let visibleCount = 0;
    
    members.forEach(member => {
        const name = member.querySelector('.member-name').textContent.toLowerCase();
        const role = member.querySelector('.member-role').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || role.includes(searchTerm)) {
            member.style.display = 'flex';
            visibleCount++;
        } else {
            member.style.display = 'none';
        }
    });
    
    // Show "no members found" message if no members match the search
    if (visibleCount === 0 && searchTerm !== '') {
        const noMembersMessage = document.createElement('div');
        noMembersMessage.className = 'no-members-message';
        noMembersMessage.textContent = 'No members found matching your search';
        memberList.appendChild(noMembersMessage);
    }
}

// Function to show all members (clear filter)
function showAllMembers() {
    const members = document.querySelectorAll('.member');
    const memberList = document.querySelector('.member-list');
    
    // Remove existing "no members" message
    const existingMessage = memberList.querySelector('.no-members-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Show all members
    members.forEach(member => {
        member.style.display = 'flex';
    });
}

// Function to apply filter buttons
function applyFilter(filterType) {
    const members = document.querySelectorAll('.member');
    const memberList = document.querySelector('.member-list');
    
    // Remove existing "no members" message
    const existingMessage = memberList.querySelector('.no-members-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    let visibleCount = 0;
    
    members.forEach(member => {
        const readiness = parseInt(member.querySelector('.readiness').textContent);
        const statusDot = member.querySelector('.status-dot');
        
        let show = true;
        
        switch (filterType) {
            case 'hydration':
                // Show members with low hydration (low readiness)
                show = readiness < 50;
                break;
            case 'injured':
                // Show members with warning status
                show = statusDot.classList.contains('warning');
                break;
            case 'pulse':
                // Show members with medium readiness
                show = readiness >= 50 && readiness < 80;
                break;
            case 'ready':
                // Show members with high readiness
                show = readiness >= 80;
                break;
            default:
                show = true;
        }
        
        member.style.display = show ? 'flex' : 'none';
        if (show) visibleCount++;
    });
    
    // Show "no members found" message if no members match the filter
    if (visibleCount === 0) {
        const noMembersMessage = document.createElement('div');
        noMembersMessage.className = 'no-members-message';
        noMembersMessage.textContent = translations[getCurrentLanguage()]['no-members-found'] || 'No members found for this filter';
        memberList.appendChild(noMembersMessage);
    }
}

// Add some dynamic functionality to progress bars
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, Math.random() * 1000);
    });
}

// Initialize progress bar animations when dashboard is shown
document.addEventListener('DOMContentLoaded', function() {
    // Animate progress bars after a short delay
    setTimeout(animateProgressBars, 500);
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Member cards now use CSS-only hover effects (border color change only)
    
    // Filter buttons now use CSS-only hover effects (border color change only)
});

// Update current date
function updateDate() {
    const dateElement = document.querySelector('.date');
    if (dateElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric' 
        };
        const formattedDate = now.toLocaleDateString('en-US', options);
        dateElement.textContent = formattedDate;
    }
}

// Update date when page loads
document.addEventListener('DOMContentLoaded', updateDate);

// Add smooth transitions for page changes
document.addEventListener('DOMContentLoaded', function() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.transition = 'opacity 0.3s ease-in-out';
    });
});

// Enhanced navigation with smooth transitions
function showPageWithTransition(pageName) {
    const currentPage = document.querySelector('.page.active');
    const targetPage = document.getElementById(pageName);
    
    if (currentPage && targetPage) {
        // Fade out current page
        currentPage.style.opacity = '0';
        
        setTimeout(() => {
            currentPage.classList.remove('active');
            targetPage.classList.add('active');
            targetPage.style.opacity = '0';
            
            // Fade in target page
            setTimeout(() => {
                targetPage.style.opacity = '1';
            }, 50);
        }, 300);
    }
}

// Notification dropdown functionality
function toggleNotifications() {
    const dropdown = document.getElementById('notification-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Close notifications when clicking outside
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('notification-dropdown');
    const bells = document.querySelectorAll('.notification-bell');
    
    if (dropdown && !dropdown.contains(e.target)) {
        // Check if click is on any notification bell
        let clickedOnBell = false;
        bells.forEach(bell => {
            if (bell.contains(e.target)) {
                clickedOnBell = true;
            }
        });
        
        if (!clickedOnBell) {
            dropdown.classList.remove('active');
        }
    }
});

// Profile dropdown functionality
function toggleProfileDropdown() {
    const dropdown = document.getElementById('profile-dropdown');
    const notificationDropdown = document.getElementById('notification-dropdown');
    
    // Close notification dropdown if open
    if (notificationDropdown) {
        notificationDropdown.classList.remove('active');
    }
    
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Profile section navigation
function showProfileSection(sectionName) {
    // For now, just show an alert - you can expand this to show different content
    const sectionTitles = {
        'personal': 'Personal Information',
        'preferences': 'Preferences',
        'security': 'Security & Privacy',
        'notifications': 'Notifications',
        'account': 'Account Settings'
    };
    
    alert(`Opening ${sectionTitles[sectionName]}...`);
}

// Show edit profile page
function showEditProfile() {
    // Close profile dropdown
    const profileDropdown = document.getElementById('profile-dropdown');
    if (profileDropdown) {
        profileDropdown.classList.remove('active');
    }
    
    // Show edit profile page
    showPage('edit-profile');
}

// Save profile changes
function saveProfile() {
    // Get form values
    const name = document.getElementById('edit-name').value;
    const rank = document.getElementById('edit-rank').value;
    const role = document.getElementById('edit-role').value;
    const id = document.getElementById('edit-id').value;
    const email = document.getElementById('edit-email').value;
    const phone = document.getElementById('edit-phone').value;
    const unit = document.getElementById('edit-unit').value;
    
    // Update member data
    const jesper = memberData.find(member => member.id === 'jesper');
    if (jesper) {
        jesper.name = name;
        jesper.rank = rank;
        jesper.role = role;
        jesper.id = id;
        jesper.email = email;
        jesper.phone = phone;
        jesper.unit = unit;
    }
    
    // Show success message
    alert('Profile updated successfully!');
    
    // Return to dashboard
    showDashboard();
}

// Language translations
const translations = {
    en: {
        // Navigation
        'nav-dashboard': 'Dashboard',
        'nav-records': 'Records',
        'nav-connections': 'Connections',
        'nav-gpt': 'MMD Defender GPT',
        'nav-help': 'Help',
        'nav-settings': 'Settings',
        'nav-logout': 'Log out',
        
        // Dashboard
        'dashboard-title': 'Dashboard',
        'dashboard-subtitle': 'Squad Overview & Mission Status',
        'team-readiness': 'Team Readiness',
        'team-members': 'Team Members',
        'mission-status': 'Mission Status',
        'equipment-status': 'Equipment Status',
        'tactical-overview': 'Tactical Overview',
        'squad-alerts': 'Squad Alerts',
        'team-metrics': 'Team Metrics',
        'physical-capability': 'Physical operational capability',
        'mental-readiness': 'Mental readiness',
        'equipment-status': 'Equipment Status',
        'communication-status': 'Communication Status',
        'current-mission': 'Current Mission',
        'mission-phase': 'Mission Phase',
        'estimated-completion': 'Estimated Completion',
        'terrain': 'Terrain',
        'weather': 'Weather',
        'threat-level': 'Threat Level',
        'medical-attention': 'needs medical attention',
        'equipment-check': 'Equipment check required',
        'mission-briefing': 'Mission briefing available',
        'team-hydration': 'Team hydration level',
        'physical-endurance': 'Physical Endurance',
        'search-members': 'Search team members',
        'operation-northwind': 'Operation Northwind',
        'planning': 'Planning',
        'urban-suburban': 'Urban/Suburban',
        'clear': 'Clear',
        'moderate': 'Moderate',
        'lindgren-medical': 'Lindgren needs medical attention',
        'karlsson-equipment': 'Karlsson equipment check required',
        'mission-briefing-available': 'Mission briefing available',
        'karlsson-supplies': 'Karlsson low on medical supplies',
        'mission-briefing-ready': 'Mission briefing ready for review',
        'next-resupply': 'Next resupply in 2 hours',
        'phase': 'Phase:',
        'reconnaissance': 'Reconnaissance',
        'estimated-completion-time': 'Estimated Completion:',
        'completion-time': '48 hours',
        'time-remaining': 'Time Remaining:',
        'next-briefing': 'Next Briefing:',
        'extraction-point': 'Extraction Point:',
        
        // Records
        'records-title': 'Records',
        'records-subtitle': 'Mission and Training Documentation',
        'records-tab': 'Records',
        'lab-data-tab': 'Lab Data',
        'images-tab': 'Images',
        'vaccination-tab': 'Vaccination',
        'search-records': 'Search records, documents, and data...',
        'blood-work': 'Blood Work',
        'hemoglobin': 'Hemoglobin',
        'white-blood-cells': 'White Blood Cells',
        'platelets': 'Platelets',
        'cholesterol': 'Cholesterol',
        'normal': 'Normal',
        'borderline': 'Borderline',
        'medical-imaging': 'Medical Imaging',
        'x-ray-chest': 'X-Ray - Chest',
        'mri-brain': 'MRI - Brain',
        'ultrasound-heart': 'Ultrasound - Heart',
        'vaccination-history': 'Vaccination History',
        'tetanus': 'Tetanus',
        'hepatitis-b': 'Hepatitis A & B',
        'meningococcal': 'Meningococcal',
        'influenza': 'Influenza',
        'up-to-date': 'Up to Date',
        'due': 'Due',
        
        // Connections
        'connections-title': 'Connections',
        'connections-subtitle': 'Connected Health & Fitness Devices',
        'apple-health-integration': 'Apple Health Integration',
        'connected': 'Connected',
        'last-sync': 'Last Sync:',
        'minutes-ago': 'minutes ago',
        'central-hub': 'Central hub for all connected device data',
        'apple-watch': 'Apple Watch',
        'heart-rate': 'Heart Rate',
        'steps': 'Steps',
        'calories': 'Calories',
        'oura-ring': 'Oura Ring',
        'sleep-quality': 'Sleep Quality',
        'recovery': 'Recovery',
        'omron': 'Omron',
        'blood-pressure': 'Blood Pressure',
        'withings': 'Withings',
        'weight': 'Weight',
        'body-fat': 'Body Fat',
        'apple-health': 'Apple Health',
        'systolic': 'Systolic',
        'diastolic': 'Diastolic',
        'last-reading': 'Last Reading:',
        'hour-ago': 'hour ago',
        'hours-ago': 'hours ago',
        
        // GPT
        'gpt-title': 'MMD Defender GPT',
        'gpt-subtitle': 'AI-Powered Defense & Mission Support',
        'gpt-welcome': 'Hello! I\'m MMD Defender GPT, your AI-powered defense and mission support assistant. I can help you with:',
        'defense-assessments': 'Defense assessments and recommendations',
        'mission-planning': 'Mission planning and coordination',
        'training-guidance': 'Training guidance and best practices',
        'equipment-support': 'Equipment and logistics support',
        'ask-question': 'Ask me anything about defense, missions, or training...',
        'send': 'Send',
        
        // Settings
        'system-theme': 'System Theme',
        'choose-theme': 'Choose your preferred interface theme',
        'dark-mode': 'Dark Mode',
        'light-mode': 'Light Mode',
        'auto-mode': 'Auto Mode',
        'language-settings': 'Language',
        'choose-language': 'Select your preferred language',
        'notifications': 'Notifications',
        'notification-settings': 'Configure notification preferences',
        'push-notifications': 'Push Notifications',
        'email-notifications': 'Email Notifications',
        'security': 'Security',
        'security-settings': 'Security and privacy settings',
        'two-factor': 'Two-Factor Authentication',
        'biometric': 'Biometric Login',
        'mission': 'Mission',
        'mission-settings': 'Mission-specific configurations',
        'auto-sync': 'Auto Sync',
        'offline-mode': 'Offline Mode',
        'data': 'Data',
        'data-settings': 'Data management and storage',
        'backup': 'Backup',
        'export': 'Export Data',
        'system': 'System',
        'system-info': 'System information and diagnostics',
        'version': 'Version',
        'build': 'Build',
        'device': 'Device',
        'storage': 'Storage',
        'good': 'Good',
        'save-changes': 'Save Changes',
        'session-timeout': 'Session Timeout',
        'auto-logout': 'Automatically log out after inactivity',
        'two-factor-auth': 'Two-Factor Authentication',
        'biometric-login': 'Biometric Login',
        'mission-sync': 'Mission Sync',
        'offline-capability': 'Offline Capability',
        'data-backup': 'Data Backup',
        'export-data': 'Export Data',
        'system-version': 'System Version',
        'build-number': 'Build Number',
        'device-info': 'Device Information',
        'storage-usage': 'Storage Usage',
        
        // Help
        'help-title': 'Help & Support',
        'help-subtitle': 'Get assistance with MMD Defender',
        'frequently-asked': 'Frequently Asked Questions',
        'contact-support': 'Contact Support',
        'system-status': 'System Status',
        'device-connections': 'Device Connections',
        'apple-health-sync': 'Apple Health Sync',
        'support-email': 'support@mymedicaldata.se',
        'how-to-use': 'How to use MMD Defender',
        'device-setup': 'Device setup and configuration',
        'data-sync': 'Data synchronization',
        'troubleshooting': 'Troubleshooting',
        'health-data-sync': 'Why is my health data not syncing from my Apple Watch?',
        'apple-watch-sync': 'Ensure your Apple Watch is connected to the same Apple ID as your iPhone, and that Apple Health has permission to share data with MMD Defender. Check the Connections page to verify device status and sync settings.',
        'supported-devices': 'What devices are supported?',
        'device-list': 'MMD Defender supports Apple Watch, Oura Ring, Omron blood pressure monitors, and Withings devices. All devices must be compatible with Apple Health for data synchronization. Check the Connections page for a full list of supported devices.',
        'add-team-members': 'How do I add new team members to the squad?',
        'add-members-answer': 'Go to the Dashboard page and click the "Add Member" button. Fill in the new member\'s information and save. They will automatically sync with the system.',
        'data-privacy': 'How secure is my data?',
        'privacy-answer': 'MMD Defender uses military-grade encryption and follows strict security protocols. All data is stored securely and never shared with third parties without your explicit consent.',
        'account-settings': 'Account Settings',
        'edit-profile': 'Edit Profile',
        'sign-out': 'Sign Out',
        'low-hydration': 'Low Hydration Alert',
        '15-minutes': '15 minutes',
        '30-minutes': '30 minutes',
        '1-hour': '1 hour',
        '2-hours': '2 hours',
        'never': 'Never',
        'extra-security': 'Add an extra layer of security',
        'overall-health': 'Overall system health',
        'mmd-api': 'MMD Defender API',
        'data-storage': 'Data Storage',
        'backup-systems': 'Backup Systems',
        'email-support': 'Email Support',
        'email-help': 'Get help via email from our technical support team',
        'monitoring': 'Monitoring',
        'connected-devices': 'Connected Devices',
        'health-overview': 'Health Data Overview',
        'total-records': 'Total Records',
        'lab-results': 'Lab Results',
        'vaccinations': 'Vaccinations',
        'medical-images': 'Medical Images',
        'emergency-protocols': 'Emergency response protocols',
        'how-can-assist': 'How can I assist you today?',
        'just-now': 'Just now',
        '2-minutes-ago': '2 minutes ago',
        '15-minutes-ago': '15 minutes ago',
        '1-hour-ago': '1 hour ago',
        'reset-defaults': 'Reset to Defaults',
        'clear-all-data': 'Clear All Data',
        'sergeant': 'Sergeant',
        'corporal': 'Corporal',
        'private': 'Private',
        'lieutenant': 'Lieutenant',
        'captain': 'Captain',
        'squad-operation': 'Squad: Alpha-7 • Operation: Northwind',
        'squad-equipment': 'Squad Equipment',
        'karlsson-armor': 'Karlsson\'s body armor needs inspection before next mission',
        'lindgren-hydration': 'Lindgren\'s hydration levels below recommended threshold',
        'northwind-briefing': 'Operation Northwind briefing documents are ready for review',
        'weapons-status': 'Weapons Status:',
        'operational-85': '85% Operational',
        'communications': 'Communications',
        'operational-100': '100% Operational',
        'medical-supplies': 'Medical Supplies:',
        'stocked-60': '60% Stocked',
        'communication-efficiency': 'Communication Efficiency',
        'hydration': 'Hydration',
        'injured': 'Injured',
        'pulse': 'Pulse',
        'ready': 'Ready',
        'mental-alertness': 'Mental Alertness',
        'operation-northwind-report': 'Operation Northwind - Final Report',
        'mission-reports': 'Mission Reports',
        'operation-shield-debrief': 'Operation Shield - Debrief',
        'completed': 'Completed',
        'operation-shield-3-days': 'Operation Shield 3 days ago',
        'blood-type': 'Blood Type:',
        'last-medical': 'Last Medical:',
        'rest-status': 'Rest Status:',
        'well-rested': 'Well Rested',
        'operational-details': 'Operational Details',
        'last-assessment': 'Last Assessment:',
        'equipment-check-label': 'Equipment Check:',
        'required': 'Required',
        'needs-repair': 'Needs Repair',
        'operational': 'Operational',
        'squad-leader': 'Squad Leader',
        'alpha-squad': 'Alpha Squad',
        'no-members-found': 'No members found for this filter',
        'ammunition': 'Ammunition:',
        'full-load': 'Full Load',
        'team-coordination': 'Team Coordination',
        'tactical-coordination': 'Tactical Coordination',
        'mental-resilience': 'Mental Resilience',
        'medic': 'Medic',
        'rifleman': 'Rifleman',
        'back-to-dashboard': '← Back to Dashboard',
        'personal-mission-readiness': 'Personal Mission Readiness',
        'personal-metrics': 'Personal Metrics',
        'medical-physical': 'Medical & Physical',
        'tactical-readiness': 'Tactical Readiness',
        'equipment-logistics': 'Equipment & Logistics',
        'rank': 'Rank:',
        'status': 'Status:',
        'weapon-proficiency': 'Weapon Proficiency:',
        'combat-experience': 'Combat Experience:',
        'specialization': 'Specialization:',
        'last-mission': 'Last Mission:',
        'clearance-level': 'Clearance Level:',
        'primary-weapon': 'Primary Weapon:',
        'secondary-weapon': 'Secondary Weapon:',
        'body-armor': 'Body Armor:',
        'expert': 'Expert',
        '8-years': '8 years',
        'urban-warfare': 'Urban Warfare',
        'top-secret': 'Top Secret',
        'ak5c-95': 'AK5C - 95%',
        'pistol-88-100': 'Pistol 88 - 100%',
        'equipment-status': 'Equipment Status',
        'training-completion': 'Training Completion',
        'mission-knowledge': 'Mission Knowledge',
        'allergies': 'Allergies:',
        'blood-type-o-plus': 'O+',
        'heart-rate': 'Resting HR:',
        'blood-pressure': 'Blood Pressure:',
        'hydration': 'Hydration',
        'sleep-hours': 'Sleep (24h):',
        'stress-level': 'Stress Level:',
        'none': 'None',
        '1-week-ago': '1 week ago',
        '2-hours-ago': '2 hours ago',
        'urban-warfare-certification': 'Urban Warfare Certification',
        'first-aid-advanced': 'First Aid Advanced',
        'certified': 'Certified',
        'advanced': 'Advanced',
        'basic': 'Basic',
        'combat-medicine': 'Combat Medicine',
        'infantry-operations': 'Infantry Operations',
        'fatigued': 'Fatigued',
        'needs-replacement': 'Needs Replacement',
        'limited': 'Limited',
        'partial-load': 'Partial Load',
        'confidential': 'Confidential',
        'secret': 'Secret',
        'penicillin': 'Penicillin',
        'blood-type-a-minus': 'A-',
        'blood-type-b-plus': 'B+',
        'not-ready': 'Not Ready',
        '5-years': '5 years',
        '2-years': '2 years',
        '3-weeks-ago': '3 weeks ago',
        '2-days-ago': '2 days ago',
        '45-100': '45/100',
        '92-100': '92/100',
        'ak5c-60': 'AK5C - 60%',
        'pistol-88-75': 'Pistol 88 - 75%',
        'physical-fitness': 'Physical Fitness',
        'fitness-score': 'Fitness Score:',
        'next-training': 'Next Training:',
        'tomorrow-09-00': 'Tomorrow, 09:00',
        
        // Profile
        'profile-title': 'Profile',
        'profile-subtitle': 'Update your personal information and preferences',
        'personal-info': 'Personal Information',
        'contact-info': 'Contact Information',
        'preferences': 'Preferences',
        'full-name': 'Full Name',
        'rank': 'Rank',
        'role': 'Role',
        'id-number': 'ID Number',
        'email': 'Email',
        'phone': 'Phone',
        'unit': 'Unit',
        'language': 'Language',
        'timezone': 'Timezone',
        'save-changes': 'Save Changes',
        'cancel': 'Cancel',
        
        // Settings
        'settings-title': 'Settings',
        'settings-subtitle': 'System Configuration & Preferences',
        'general': 'General',
        'language-desc': 'Select your preferred language',
        'time-format': 'Time Format',
        'time-format-desc': 'Choose your preferred time display format',
        'notifications': 'Notifications',
        'notifications-desc': 'Configure notification preferences',
        
        // Common
        'english': 'English',
        'swedish': 'Swedish'
    },
    sv: {
        // Navigation
        'nav-dashboard': 'Instrumentpanel',
        'nav-records': 'Journaler',
        'nav-connections': 'Anslutningar',
        'nav-gpt': 'MMD Defender GPT',
        'nav-help': 'Hjälp',
        'nav-settings': 'Inställningar',
        'nav-logout': 'Logga ut',
        
        // Dashboard
        'dashboard-title': 'Instrumentpanel',
        'dashboard-subtitle': 'Gruppöversikt & Uppdragstatus',
        'team-readiness': 'Gruppberedskap',
        'team-members': 'Gruppmedlemmar',
        'mission-status': 'Uppdragstatus',
        'equipment-status': 'Utrustningsstatus',
        'tactical-overview': 'Taktisk översikt',
        'squad-alerts': 'Gruppvarningar',
        'team-metrics': 'Gruppstatistik',
        'physical-capability': 'Fysisk operativ kapacitet',
        'mental-readiness': 'Mental beredskap',
        'equipment-status': 'Utrustningsstatus',
        'communication-status': 'Kommunikationsstatus',
        'current-mission': 'Aktuellt uppdrag',
        'mission-phase': 'Uppdragsphase',
        'estimated-completion': 'Beräknad slutföring',
        'terrain': 'Terräng',
        'weather': 'Väder',
        'threat-level': 'Hotnivå',
        'medical-attention': 'behöver medicinsk vård',
        'equipment-check': 'Utrustningskontroll krävs',
        'mission-briefing': 'Uppdragsgenomgång tillgänglig',
        'team-hydration': 'Grupphydratationsnivå',
        'physical-endurance': 'Fysisk uthållighet',
        'search-members': 'Sök gruppmedlemmar',
        'operation-northwind': 'Operation Nordvind',
        'planning': 'Planering',
        'urban-suburban': 'Stads-/förstadsmiljö',
        'clear': 'Klart',
        'moderate': 'Måttlig',
        'lindgren-medical': 'Lindgren behöver medicinsk vård',
        'karlsson-equipment': 'Karlsson utrustningskontroll krävs',
        'mission-briefing-available': 'Uppdragsgenomgång tillgänglig',
        'karlsson-supplies': 'Karlsson har ont om medicinska förnödenheter',
        'mission-briefing-ready': 'Uppdragsgenomgång redo för granskning',
        'next-resupply': 'Nästa försörjning om 2 timmar',
        'phase': 'Fas:',
        'reconnaissance': 'Rekognosering',
        'estimated-completion-time': 'Beräknad slutföring:',
        'completion-time': '48 timmar',
        'time-remaining': 'Återstående tid:',
        'next-briefing': 'Nästa genomgång:',
        'extraction-point': 'Upphämtningspunkt:',
        
        // Records
        'records-title': 'Journaler',
        'records-subtitle': 'Uppdrags- och träningsdokumentation',
        'records-tab': 'Journaler',
        'lab-data-tab': 'Labdata',
        'images-tab': 'Bilder',
        'vaccination-tab': 'Vaccination',
        'search-records': 'Sök journaler, dokument och data...',
        'blood-work': 'Blodprov',
        'hemoglobin': 'Hemoglobin',
        'white-blood-cells': 'Vita blodkroppar',
        'platelets': 'Blodplättar',
        'cholesterol': 'Kolesterol',
        'normal': 'Normal',
        'borderline': 'Gränsvärde',
        'medical-imaging': 'Medicinsk bilddiagnostik',
        'x-ray-chest': 'Röntgen - Bröstkorg',
        'mri-brain': 'MRI - Hjärna',
        'ultrasound-heart': 'Ultraljud - Hjärta',
        'vaccination-history': 'Vaccinationshistorik',
        'tetanus': 'Stelkramp',
        'hepatitis-b': 'Hepatit A & B',
        'meningococcal': 'Meningokock',
        'influenza': 'Influensa',
        'up-to-date': 'Uppdaterad',
        'due': 'Förfallen',
        
        // Connections
        'connections-title': 'Anslutningar',
        'connections-subtitle': 'Anslutna hälsa- och träningsenheter',
        'apple-health-integration': 'Apple Health Integration',
        'connected': 'Ansluten',
        'last-sync': 'Senaste synkronisering:',
        'minutes-ago': 'minuter sedan',
        'central-hub': 'Central nav för all ansluten enhetsdata',
        'apple-watch': 'Apple Watch',
        'heart-rate': 'Hjärtfrekvens',
        'steps': 'Steg',
        'calories': 'Kalorier',
        'oura-ring': 'Oura Ring',
        'sleep-quality': 'Sömnkvalitet',
        'recovery': 'Återhämtning',
        'omron': 'Omron',
        'blood-pressure': 'Blodtryck',
        'withings': 'Withings',
        'weight': 'Vikt',
        'body-fat': 'Kroppsfett',
        'apple-health': 'Apple Health',
        'systolic': 'Systolisk',
        'diastolic': 'Diastolisk',
        'last-reading': 'Senaste mätning:',
        'hour-ago': 'timme sedan',
        'hours-ago': 'timmar sedan',
        
        // GPT
        'gpt-title': 'MMD Defender GPT',
        'gpt-subtitle': 'AI-driven försvar och uppdragsstöd',
        'gpt-welcome': 'Hej! Jag är MMD Defender GPT, din AI-drivna försvar och uppdragsstöd assistent. Jag kan hjälpa dig med:',
        'defense-assessments': 'Försvarsbedömningar och rekommendationer',
        'mission-planning': 'Uppdragsplanering och koordinering',
        'training-guidance': 'Träningsvägledning och bästa praxis',
        'equipment-support': 'Utrustning och logistikstöd',
        'ask-question': 'Fråga mig vad som helst om försvar, uppdrag eller träning...',
        'send': 'Skicka',
        
        // Settings
        'system-theme': 'System Theme',
        'choose-theme': 'Choose your preferred interface theme',
        'dark-mode': 'Dark Mode',
        'light-mode': 'Light Mode',
        'auto-mode': 'Auto Mode',
        'language-settings': 'Language',
        'choose-language': 'Select your preferred language',
        'notifications': 'Notifications',
        'notification-settings': 'Configure notification preferences',
        'push-notifications': 'Push Notifications',
        'email-notifications': 'Email Notifications',
        'security': 'Security',
        'security-settings': 'Security and privacy settings',
        'two-factor': 'Two-Factor Authentication',
        'biometric': 'Biometric Login',
        'mission': 'Mission',
        'mission-settings': 'Mission-specific configurations',
        'auto-sync': 'Auto Sync',
        'offline-mode': 'Offline Mode',
        'data': 'Data',
        'data-settings': 'Data management and storage',
        'backup': 'Backup',
        'export': 'Export Data',
        'system': 'System',
        'system-info': 'System information and diagnostics',
        'version': 'Version',
        'build': 'Build',
        'device': 'Device',
        'storage': 'Storage',
        'good': 'Good',
        'save-changes': 'Save Changes',
        
        // Settings
        'system-theme': 'Systemtema',
        'choose-theme': 'Välj ditt föredragna gränssnittstema',
        'dark-mode': 'Mörkt läge',
        'light-mode': 'Ljust läge',
        'auto-mode': 'Automatiskt läge',
        'language-settings': 'Språk',
        'choose-language': 'Välj ditt föredragna språk',
        'notifications': 'Notifieringar',
        'notification-settings': 'Konfigurera notifieringsinställningar',
        'push-notifications': 'Push-notifieringar',
        'email-notifications': 'E-postnotifieringar',
        'security': 'Säkerhet',
        'security-settings': 'Säkerhets- och integritetsinställningar',
        'two-factor': 'Tvåfaktorsautentisering',
        'biometric': 'Biometrisk inloggning',
        'mission': 'Uppdrag',
        'mission-settings': 'Uppdragsspecifika konfigurationer',
        'auto-sync': 'Automatisk synkronisering',
        'offline-mode': 'Offlineläge',
        'data': 'Data',
        'data-settings': 'Datahantering och lagring',
        'backup': 'Säkerhetskopiering',
        'export': 'Exportera data',
        'system': 'System',
        'system-info': 'Systeminformation och diagnostik',
        'version': 'Version',
        'build': 'Build',
        'device': 'Enhet',
        'storage': 'Lagring',
        'good': 'Bra',
        'save-changes': 'Spara ändringar',
        'session-timeout': 'Sessionsutgång',
        'auto-logout': 'Logga automatiskt ut efter inaktivitet',
        'two-factor-auth': 'Tvåfaktorsautentisering',
        'biometric-login': 'Biometrisk inloggning',
        'mission-sync': 'Uppdrags-synkronisering',
        'offline-capability': 'Offline-funktionalitet',
        'data-backup': 'Datasäkerhetskopiering',
        'export-data': 'Exportera data',
        'system-version': 'Systemversion',
        'build-number': 'Build-nummer',
        'device-info': 'Enhetsinformation',
        'storage-usage': 'Lagringsanvändning',
        
        // Help
        'help-title': 'Hjälp & Support',
        'help-subtitle': 'Få hjälp med MMD Defender',
        'frequently-asked': 'Frequently Asked Questions',
        'contact-support': 'Contact Support',
        'system-status': 'System Status',
        'device-connections': 'Device Connections',
        'apple-health-sync': 'Apple Health Sync',
        'support-email': 'support@mymedicaldata.se',
        'how-to-use': 'How to use MMD Defender',
        'device-setup': 'Device setup and configuration',
        'data-sync': 'Data synchronization',
        'troubleshooting': 'Troubleshooting',
        'health-data-sync': 'Why is my health data not syncing from my Apple Watch?',
        'apple-watch-sync': 'Ensure your Apple Watch is connected to the same Apple ID as your iPhone, and that Apple Health has permission to share data with MMD Defender. Check the Connections page to verify device status and sync settings.',
        'supported-devices': 'What devices are supported?',
        'device-list': 'MMD Defender supports Apple Watch, Oura Ring, Omron blood pressure monitors, and Withings devices. All devices must be compatible with Apple Health for data synchronization. Check the Connections page for a full list of supported devices.',
        'frequently-asked': 'Vanliga frågor',
        'contact-support': 'Kontakta support',
        'system-status': 'Systemstatus',
        'device-connections': 'Enhetsanslutningar',
        'apple-health-sync': 'Apple Health-synkronisering',
        'support-email': 'support@mymedicaldata.se',
        'how-to-use': 'Hur man använder MMD Defender',
        'device-setup': 'Enhetsinstallation och konfiguration',
        'data-sync': 'Datasynkronisering',
        'troubleshooting': 'Felsökning',
        'health-data-sync': 'Varför synkroniseras inte min hälsodata från min Apple Watch?',
        'apple-watch-sync': 'Se till att din Apple Watch är ansluten till samma Apple ID som din iPhone, och att Apple Health har tillstånd att dela data med MMD Defender. Kontrollera Anslutningar-sidan för att verifiera enhetsstatus och synkroniseringsinställningar.',
        'supported-devices': 'Vilka enheter stöds?',
        'device-list': 'MMD Defender stöder Apple Watch, Oura Ring, Omron blodtrycksmätare och Withings-enheter. Alla enheter måste vara kompatibla med Apple Health för datasynkronisering. Kontrollera Anslutningar-sidan för en fullständig lista över stödda enheter.',
        'add-team-members': 'Hur lägger jag till nya gruppmedlemmar?',
        'add-members-answer': 'Gå till Dashboard-sidan och klicka på "Add Member" knappen. Fyll i den nya medlemmens information och spara. De kommer automatiskt att synkroniseras med systemet.',
        'data-privacy': 'Hur säker är min data?',
        'privacy-answer': 'MMD Defender använder militärgrad kryptering och följer strikta säkerhetsprotokoll. All data lagras säkert och delas aldrig med tredje parter utan ditt uttryckliga tillstånd.',
        'account-settings': 'Kontoinställningar',
        'edit-profile': 'Redigera profil',
        'sign-out': 'Logga ut',
        'low-hydration': 'Låg hydratationsvarning',
        '15-minutes': '15 minuter',
        '30-minutes': '30 minuter',
        '1-hour': '1 timme',
        '2-hours': '2 timmar',
        'never': 'Aldrig',
        'extra-security': 'Lägg till ett extra säkerhetslager',
        'overall-health': 'Övergripande systemhälsa',
        'mmd-api': 'MMD Defender API',
        'data-storage': 'Datalagring',
        'backup-systems': 'Säkerhetskopieringssystem',
        'email-support': 'E-postsupport',
        'email-help': 'Få hjälp via e-post från vårt tekniska supportteam',
        'monitoring': 'Övervakning',
        'connected-devices': 'Anslutna enheter',
        'health-overview': 'Hälsodataöversikt',
        'total-records': 'Totalt antal poster',
        'lab-results': 'Labresultat',
        'vaccinations': 'Vaccinationer',
        'medical-images': 'Medicinska bilder',
        'emergency-protocols': 'Nödhjälpsprotokoll',
        'how-can-assist': 'Hur kan jag hjälpa dig idag?',
        'just-now': 'Precis nu',
        '2-minutes-ago': '2 minuter sedan',
        '15-minutes-ago': '15 minuter sedan',
        '1-hour-ago': '1 timme sedan',
        'reset-defaults': 'Återställ till standard',
        'clear-all-data': 'Rensa all data',
        'sergeant': 'Sergeant',
        'corporal': 'Korpral',
        'private': 'Menig',
        'lieutenant': 'Löjtnant',
        'captain': 'Kapten',
        'squad-operation': 'Grupp: Alpha-7 • Operation: Northwind',
        'squad-equipment': 'Grupputrustning',
        'karlsson-armor': 'Karlssons kroppsskydd behöver inspektion före nästa uppdrag',
        'lindgren-hydration': 'Lindgrens hydratationsnivåer under rekommenderad tröskel',
        'northwind-briefing': 'Operation Northwind briefingdokument är redo för granskning',
        'weapons-status': 'Vapenstatus:',
        'operational-85': '85% Operativ',
        'communications': 'Kommunikation',
        'operational-100': '100% Operativ',
        'medical-supplies': 'Medicinska förnödenheter:',
        'stocked-60': '60% Lagrad',
        'communication-efficiency': 'Kommunikationseffektivitet',
        'hydration': 'Hydrering',
        'injured': 'Skadad',
        'pulse': 'Puls',
        'ready': 'Redo',
        'mental-alertness': 'Mental vakenhet',
        'operation-northwind-report': 'Operation Northwind - Slutrapport',
        'mission-reports': 'Uppdragsrapporter',
        'operation-shield-debrief': 'Operation Shield - Efterrapport',
        'completed': 'Slutförd',
        'operation-shield-3-days': 'Operation Shield 3 dagar sedan',
        'blood-type': 'Blodgrupp:',
        'last-medical': 'Senaste medicinska:',
        'rest-status': 'Vilostatus:',
        'well-rested': 'Vilad',
        'operational-details': 'Operativa detaljer',
        'last-assessment': 'Senaste bedömning:',
        'equipment-check-label': 'Utrustningskontroll:',
        'required': 'Krävs',
        'needs-repair': 'Behöver reparation',
        'operational': 'Operativ',
        'squad-leader': 'Gruppchef',
        'alpha-squad': 'Alpha-gruppen',
        'no-members-found': 'Inga medlemmar hittades för denna filter',
        'ammunition': 'Ammunition:',
        'full-load': 'Full laddning',
        'team-coordination': 'Gruppkoordinering',
        'tactical-coordination': 'Taktisk koordinering',
        'mental-resilience': 'Mental motståndskraft',
        'medic': 'Sanitär',
        'rifleman': 'Skytt',
        'back-to-dashboard': '← Tillbaka till instrumentpanel',
        'personal-mission-readiness': 'Personlig uppdragsberedskap',
        'personal-metrics': 'Personliga mått',
        'medical-physical': 'Medicinsk & fysisk',
        'tactical-readiness': 'Taktisk beredskap',
        'equipment-logistics': 'Utrustning & logistik',
        'rank': 'Grad:',
        'status': 'Status:',
        'weapon-proficiency': 'Vapenfärdighet:',
        'combat-experience': 'Stridserfarenhet:',
        'specialization': 'Specialisering:',
        'last-mission': 'Senaste uppdrag:',
        'clearance-level': 'Säkerhetsnivå:',
        'primary-weapon': 'Primärt vapen:',
        'secondary-weapon': 'Sekundärt vapen:',
        'body-armor': 'Kroppsskydd:',
        'expert': 'Expert',
        '8-years': '8 år',
        'urban-warfare': 'Stadsstrid',
        'top-secret': 'Högsta hemlig',
        'ak5c-95': 'AK5C - 95%',
        'pistol-88-100': 'Pistol 88 - 100%',
        'equipment-status': 'Utrustningsstatus',
        'training-completion': 'Utbildningsslutförande',
        'mission-knowledge': 'Uppdragskunskap',
        'allergies': 'Allergier:',
        'blood-type-o-plus': 'O+',
        'heart-rate': 'Vilopuls:',
        'blood-pressure': 'Blodtryck:',
        'hydration': 'Hydrering',
        'sleep-hours': 'Sömn (24h):',
        'stress-level': 'Stressnivå:',
        'none': 'Inga',
        '1-week-ago': '1 vecka sedan',
        '2-hours-ago': '2 timmar sedan',
        'urban-warfare-certification': 'Stadsstrids-certifiering',
        'first-aid-advanced': 'Första hjälpen avancerad',
        'certified': 'Certifierad',
        'advanced': 'Avancerad',
        'basic': 'Grundläggande',
        'combat-medicine': 'Stridsmedicin',
        'infantry-operations': 'Infanterioperationer',
        'fatigued': 'Trött',
        'needs-replacement': 'Behöver ersättning',
        'limited': 'Begränsad',
        'partial-load': 'Delvis laddning',
        'confidential': 'Konfidentiell',
        'secret': 'Hemlig',
        'penicillin': 'Penicillin',
        'blood-type-a-minus': 'A-',
        'blood-type-b-plus': 'B+',
        'not-ready': 'Inte redo',
        '5-years': '5 år',
        '2-years': '2 år',
        '3-weeks-ago': '3 veckor sedan',
        '2-days-ago': '2 dagar sedan',
        '45-100': '45/100',
        '92-100': '92/100',
        'ak5c-60': 'AK5C - 60%',
        'pistol-88-75': 'Pistol 88 - 75%',
        'physical-fitness': 'Fysisk kondition',
        'fitness-score': 'Konditionspoäng:',
        'next-training': 'Nästa träning:',
        'tomorrow-09-00': 'Imorgon, 09:00',
        
        // Profile
        'profile-title': 'Profil',
        'profile-subtitle': 'Uppdatera din personliga information och preferenser',
        'personal-info': 'Personlig information',
        'contact-info': 'Kontaktinformation',
        'preferences': 'Preferenser',
        'full-name': 'Fullständigt namn',
        'rank': 'Grad',
        'role': 'Roll',
        'id-number': 'ID-nummer',
        'email': 'E-post',
        'phone': 'Telefon',
        'unit': 'Enhet',
        'language': 'Språk',
        'timezone': 'Tidszon',
        'save-changes': 'Spara ändringar',
        'cancel': 'Avbryt',
        
        // Settings
        'settings-title': 'Inställningar',
        'settings-subtitle': 'Systemkonfiguration & Preferenser',
        'general': 'Allmänt',
        'language-desc': 'Välj ditt föredragna språk',
        'time-format': 'Tidsformat',
        'time-format-desc': 'Välj ditt föredragna tidsvisningsformat',
        'notifications': 'Aviseringar',
        'notifications-desc': 'Konfigurera aviseringspreferenser',
        
        // Common
        'english': 'Engelska',
        'swedish': 'Svenska'
    }
};

// Change language function
function changeLanguage(lang) {
    // Store language preference
    localStorage.setItem('language', lang);
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            // Check if it's an input with placeholder
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update select options
    document.querySelectorAll('select[onchange*="changeLanguage"]').forEach(select => {
        select.value = lang;
    });
    
    // Update date format based on language
    updateDateFormat(lang);
}

// Update date format based on language
function updateDateFormat(lang) {
    const today = new Date();
    let formattedDate;
    
    if (lang === 'sv') {
        // Swedish format: "Torsdag, 21-08-2025"
        const options = { 
            weekday: 'long', 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric' 
        };
        formattedDate = today.toLocaleDateString('sv-SE', options);
    } else {
        // English format: "Thursday, 21-08-2025"
        const options = { 
            weekday: 'long', 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric' 
        };
        formattedDate = today.toLocaleDateString('en-US', options);
    }
    
    // Ensure first letter is capitalized
    formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
    
    // Update all date elements
    document.querySelectorAll('.date[data-translate="thursday-date"]').forEach(dateElement => {
        dateElement.textContent = formattedDate;
    });
}

// Get current language
function getCurrentLanguage() {
    return localStorage.getItem('language') || 'en';
}

// Helper function to translate values
function translateValue(value) {
    const currentLang = getCurrentLanguage();
    const translationKey = value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    if (translations[currentLang] && translations[currentLang][translationKey]) {
        return translations[currentLang][translationKey];
    }
    return value;
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Always start with English as default
    changeLanguage('en');
    
    // Set the language selectors to English
    document.querySelectorAll('#edit-language, #settings-language').forEach(select => {
        select.value = 'en';
    });
});

// Save settings function
function saveSettings() {
    const language = document.getElementById('settings-language').value;
    changeLanguage(language);
    alert('Settings saved successfully!');
}

// Close profile dropdown when clicking outside
document.addEventListener('click', function(e) {
    const profileDropdown = document.getElementById('profile-dropdown');
    const avatars = document.querySelectorAll('.user-avatar');
    
    if (profileDropdown && !profileDropdown.contains(e.target)) {
        // Check if click is on any avatar
        let clickedOnAvatar = false;
        avatars.forEach(avatar => {
            if (avatar.contains(e.target)) {
                clickedOnAvatar = true;
            }
        });
        
        if (!clickedOnAvatar) {
            profileDropdown.classList.remove('active');
        }
    }
});

// Profile tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const profileTabs = document.querySelectorAll('.profile-tab');
    const profileTabContents = document.querySelectorAll('.profile-tab-content');

    profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            profileTabs.forEach(t => t.classList.remove('active'));
            profileTabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab + '-tab');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});

// Logout function
function logout() {
    if (confirm('Are you sure you want to sign out?')) {
        alert('Logout functionality would be implemented here.');
        // In a real application, this would redirect to login page
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + 1-6 for navigation
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showPage('dashboard');
                break;
            case '2':
                e.preventDefault();
                showPage('records');
                break;
            case '3':
                e.preventDefault();
                showPage('connections');
                break;
            case '4':
                e.preventDefault();
                showPage('gpt');
                break;
            case '5':
                e.preventDefault();
                showPage('help');
                break;
            case '6':
                e.preventDefault();
                showPage('settings');
                break;
        }
    }
    
    // Escape key to go back to dashboard
    if (e.key === 'Escape') {
        showDashboard();
    }
});

// Records page tab functionality
document.addEventListener('DOMContentLoaded', function() {
    const menuTabs = document.querySelectorAll('.menu-tab');
    const tabContents = document.querySelectorAll('.records-tab-content');
    
    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            menuTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab + '-tab');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});

// Settings page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Toggle switch functionality
    const toggleInputs = document.querySelectorAll('.toggle-input');
    
    toggleInputs.forEach(toggle => {
        toggle.addEventListener('change', function() {
            // Toggle functionality - no text updates needed
        });
    });
    
    // Action buttons functionality
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent;
            
            if (buttonText === 'Save Changes') {
                // Simulate saving changes
                this.textContent = 'Saving...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.textContent = 'Saved!';
                    setTimeout(() => {
                        this.textContent = 'Save Changes';
                        this.disabled = false;
                    }, 1500);
                }, 1000);
            } else if (buttonText === 'Reset to Defaults') {
                // Reset all settings to defaults
                if (confirm('Are you sure you want to reset all settings to their default values?')) {
                    resetSettingsToDefaults();
                }
            } else if (buttonText === 'Clear All Data') {
                // Clear all data confirmation
                if (confirm('WARNING: This will permanently delete all data. Are you absolutely sure?')) {
                    if (confirm('This action cannot be undone. Type "DELETE" to confirm.')) {
                        alert('Data clearing functionality would be implemented here.');
                    }
                }
            }
        });
    });
    
    // Function to reset settings to defaults
    function resetSettingsToDefaults() {
        // Reset theme
        const themeSelect = document.querySelector('select[class*="setting-select"]');
        if (themeSelect) themeSelect.value = 'dark';
        
        // Reset toggles
        const toggles = document.querySelectorAll('.toggle-input');
        toggles.forEach(toggle => {
            if (toggle.id === 'notifications' || toggle.id === 'encryption' || 
                toggle.id === 'audit-log' || toggle.id === 'emergency-alerts' || 
                toggle.id === 'location-tracking' || toggle.id === 'health-monitoring' || 
                toggle.id === 'cloud-sync') {
                toggle.checked = true;
            } else {
                toggle.checked = false;
            }
            
            // Toggle state updated - no text updates needed
        });
        
        // Reset selects
        const selects = document.querySelectorAll('.setting-select');
        selects.forEach(select => {
            if (select.querySelector('option[value="30"]')) {
                select.value = '30'; // Session timeout
            } else if (select.querySelector('option[value="60"]')) {
                select.value = '60'; // Auto-sync frequency
            } else if (select.querySelector('option[value="365"]')) {
                select.value = '365'; // Data retention
            } else if (select.querySelector('option[value="daily"]')) {
                select.value = 'daily'; // Backup frequency
            }
        });
        
        alert('Settings have been reset to defaults.');
    }
});

// Help page FAQ functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
    
    // Support button functionality
    const supportBtn = document.querySelector('.support-btn');
    if (supportBtn) {
        supportBtn.addEventListener('click', function() {
            alert('Documentation would open in a new window or tab. This would typically link to a comprehensive user manual or help documentation.');
        });
    }
});
