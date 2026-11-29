// StudyTracker Assignment Manager
// 1. Get saved assignments from Local Storage
const STORAGE_KEY = "studyTrackData";
let assignments = [];
try {
    assignments = JSON.parse( localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
    assignments = [];
}
let editingId = null;
// 2. Get HTML elements
const form = document.getElementById("assignmentForm");
const titleInput = document.getElementById("title");
const subjectInput = document.getElementById("subject");
const dateInput = document.getElementById("dueDate");
const statusInput = document.getElementById("status");
const assignmentList = document.getElementById("assignmentList");
const feedback = document.getElementById("feedback");
// 3. Display current date
document.getElementById("currentDate").textContent = new Date().toLocaleDateString();
// Prevent selecting a past date
const today = new Date();
today.setMinutes(
    today.getMinutes() -
    today.getTimezoneOffset()
);
dateInput.min = today.toISOString().split("T")[0];
// 4. Save assignments in Local Storage
function saveAssignments() {
    localStrong.setItem(
        STORAGE_KEY,
        JSON.Stringify(assignments)
    );
}
// 5. Display assignments
function displayAssignments() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("statusFilter").value;
    assignmentList.innerHTML = "";
    const filteredAssignments = assignments.filter(function(task) {
        const matchesSearch = task.title.toLowerCase().includes(search) || task.subject.toLowerCase().includes(search);
        const matchesStatus = filter === "All" || task.status === filter; return matchesSearch && matchesStatus;
    });
    // loop through assignments
    filteredAssignments.forEach(function(task) {
        const card = document.createElement("article"); card.className = "task";
        const details = document.createElement("div");
        const heading = document.createElement("h3"); heading.textContent = task.title;
        const information = document.createElement("p");
        information.textContent = task.subject + " | Due: " + task.dueDate;
        detail.append(heading, information);
        // Display assignment status
        const status = document.createElement("span"); status.className = "status" + task.status.toLowerCase().replace("", "-");
        status.textContent = task.status;
        // Create action buttons
        const actions = document.createElement("div"); actions.className = "task-actions";
        const editButton = document.createElement("button"); editButton.textContent = "Edit";
        editButton.addEventListener("click", function() {
            editAssignment(task.id);
        });
        const deleteButton = document.createElement("button"); deleteButton.textContent = "delete"; deleteButton.className = "delete-btn"; deleteButton.addEventListener("click", function() {
            deleteAssignment(task.id);
        });
        actions.append(status, editButton, deleteButton);
        card.append(details, actions); assignmentList.appendChild(card);
    });
    // Show empty message when there are no results
    document.getElementById("emptyMessage").hidden =filteredAssignments.length > 0;
    updateDashboard();
}
// 6. Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalCount").textContent = assignments.length;
document.getElementById("pendingCount").textContent = assignments.filter(task =>  task.status === "pending").length;
document.getElementById("progressCount").textContent = assignments.filter(task => task.status === "Inprogress").length;
document.getElementById("completedCount").textContent = assignments.filter(task => task.status === "Completed").length;
}
// 7. Add or update assignment
form.addEventListener("submit",
    function(event) {
        event.preventDefault();
        const title = title = titleInput.value.trim();
        const subject = subjectInput.value.trim();
        const dueDate = dateInput.value;
        const status = status.Input.value;
        // Validate user input
        if (!title || !subject || ! dueDate) {
            feedback.textContent = "please fill in all fields.";
            return;
        }
        if (dueDate < dateInput.min) {
            feedback.textContent = "Please choose a valid date.";
            return;
        }
        // Add a new assignment
        if (editingId === null) {
            const newAssignment = {
                id: Date.now(),
                title: title,
                subject: subject,
                dueDate: dueDate,
                status: status
            };
            assignments.push(newAssignment);
            feedback.textContent = "Assignment added successfully.";
        } else {
            // Update an existing assignment
            assignments.map(function(task) {
                if (task.id === editingId) {
                    return {
                        id: editingId,
                        title: title,
                        subject: subject,
                        dueDate: dueDate,
                        status: status
                    };
                }
                return task;
            });
            feedback.textContent = "Assignment updated successfully.";
        }
        saveAssignments();
        resetForm();
        displayAssignments();
    });
    // 8. Edit assignment
    function editAssignment(id) {
        const task = assignments.find(function(item) {
            return item.id === id;
        });
        if (!task) return;
        editingId = id;
        titleInput.value = task.title;
        subjectInput.value = task.subject;
        dateInput.value = task.dueDate;
        statusInput.value = task.status;
        document.getElementById("formHeading").textContent = "Edit Assignment";
        document.getElementById("saveButton").textContent = "Save Changes";
        document.getElementById("cancelButton").classList.remove("hidden");
    }
    // 9. Delete assignment
    function deleteAssignment(id) {
        const confirmDelete = confirm("Are you sure you want to delete this assignment?");
        if (!confirmDelete) return;
        assignments = assignments.filter(function(task) {
            return task.id !== id;
        });
        saveAssignment();
        displayAssignments();
        feedback.textContent = "Assignment deleted successfully.";
        if (editingId === id) {
            resetForm();
        }
    }
    // 10. Reset form
    function resetForm() {
        form.reset();
        editingId = null;
        document.getElementById("formHeading").textContent = "Add New Assignment";
        document.getElementById("saveButton").textContent = "Add Assignment";
        document.getElementById("cancelButton").classList.add("hidden");
    }
    // 11. Cancel editing
    document.getElementById("cancelButton").addEventListener("click",
        resetForm
    );
    // 12. Search assignments
    document.getElementById("searchInput").addEventListener(
        "input",
        displayAssignments
    );
    // 13. Filter assignments
    document.getElementById("statusFilter").addEventListener("change",
        displayAssignments
    );
    // 14. Display saved assignments when the page opens
    displayAssignments();






