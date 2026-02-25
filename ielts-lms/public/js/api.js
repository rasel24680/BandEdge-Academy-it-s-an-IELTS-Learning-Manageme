// API Utilities
const API_BASE = `${window.location.origin}/api`;

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', data = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'API Error');
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Helper function for form data (file uploads)
async function apiCallWithFile(endpoint, method = 'POST', formData) {
  try {
    const options = {
      method,
      body: formData
    };

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'API Error');
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Authentication
const Auth = {
  async signup(name, email, password, confirmPassword) {
    return apiCall('/auth/signup', 'POST', { name, email, password, confirmPassword });
  },

  async login(email, password, role) {
    return apiCall('/auth/login', 'POST', { email, password, role });
  },

  async logout() {
    return apiCall('/auth/logout', 'GET');
  },

  async getProfile() {
    return apiCall('/auth/profile', 'GET');
  }
};

// Courses
const Courses = {
  async getAll() {
    return apiCall('/courses/all', 'GET');
  },

  async getById(courseId) {
    return apiCall(`/courses/${courseId}`, 'GET');
  },

  async getByModule(module) {
    return apiCall(`/courses/module/${module}`, 'GET');
  },

  async getMaterials(courseId) {
    return apiCall(`/courses/${courseId}/materials`, 'GET');
  },

  async getAssignments(courseId) {
    return apiCall(`/courses/${courseId}/assignments`, 'GET');
  },

  async getMockTests(courseId) {
    return apiCall(`/courses/${courseId}/mock-tests`, 'GET');
  },

  async submitAssignment(assignmentId, submissionText, file = null) {
    const formData = new FormData();
    formData.append('submissionText', submissionText);
    if (file) {
      formData.append('file', file);
    }
    return apiCallWithFile(`/courses/${assignmentId}/submit`, 'POST', formData);
  }
};

// Student
const Student = {
  async getDashboard() {
    return apiCall('/student/dashboard', 'GET');
  },

  async getEnrolledCourses() {
    return apiCall('/student/courses', 'GET');
  },

  async enrollCourse(courseId) {
    return apiCall('/student/enroll', 'POST', { courseId });
  }
};

// Admin
const Admin = {
  async getStudents() {
    return apiCall('/admin/students', 'GET');
  },

  async getAllCourses() {
    return apiCall('/admin/courses', 'GET');
  },

  async getEnrollments() {
    return apiCall('/admin/enrollments', 'GET');
  },

  async createCourse(title, description, module, price, durationWeeks, level) {
    return apiCall('/admin/course/create', 'POST', { title, description, module, price, durationWeeks, level });
  },

  async updateCourse(courseId, data) {
    return apiCall(`/admin/course/${courseId}`, 'PUT', data);
  },

  async deleteCourse(courseId) {
    return apiCall(`/admin/course/${courseId}`, 'DELETE');
  },

  async uploadMaterial(courseId, title, description, file) {
    const formData = new FormData();
    formData.append('courseId', courseId);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('file', file);
    return apiCallWithFile('/admin/material/upload', 'POST', formData);
  },

  async createAssignment(courseId, title, description, dueDate) {
    return apiCall('/admin/assignment/create', 'POST', { courseId, title, description, dueDate });
  },

  async getAssignmentSubmissions(assignmentId) {
    return apiCall(`/admin/assignment/${assignmentId}/submissions`, 'GET');
  },

  async submitFeedback(submissionId, feedback, score) {
    return apiCall(`/admin/submission/${submissionId}/feedback`, 'PUT', { feedback, score });
  },

  async createMockTest(courseId, title, description, durationMinutes, totalMarks) {
    return apiCall('/admin/mock-test/create', 'POST', { courseId, title, description, durationMinutes, totalMarks });
  }
};

// UI Utilities
function showAlert(message, type = 'success') {
  // Try to find alert-container, or create one
  let container = document.getElementById('alert-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'alert-container';
    container.className = 'alert-container';
    document.body.appendChild(container);
  }

  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  container.appendChild(alertDiv);

  setTimeout(() => alertDiv.remove(), 5000);
}

function showLoading(element) {
  element.innerHTML = '<div class="spinner"></div>';
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getElementById(id) {
  return document.getElementById(id);
}

function querySelector(selector) {
  return document.querySelector(selector);
}

function querySelectorAll(selector) {
  return document.querySelectorAll(selector);
}

// Check if user is authenticated
async function checkAuth() {
  try {
    const profile = await Auth.getProfile();
    return profile;
  } catch (error) {
    return null;
  }
}

// Navigation helper
function redirectTo(path) {
  window.location.href = path;
}
