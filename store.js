// Simple local storage wrapper to persist application state
const Store = {
  // Profiles
  getProfile: () => {
    const p = localStorage.getItem('agentic_profile');
    return p ? JSON.parse(p) : null;
  },
  saveProfile: (profileData) => {
    localStorage.setItem('agentic_profile', JSON.stringify(profileData));
  },
  hasProfile: () => {
    return Store.getProfile() !== null;
  },

  // Applications
  getApplications: () => {
    const a = localStorage.getItem('agentic_applications');
    return a ? JSON.parse(a) : [];
  },
  saveApplication: (jobId, company, title) => {
    const apps = Store.getApplications();
    // Check if already applied
    if (apps.find(a => a.jobId === jobId)) return false;
    
    apps.push({
      id: "app-" + Date.now(),
      jobId,
      company,
      title,
      status: 'Applied', // Applied, Interview, Rejected, Accepted
      dateApplied: new Date().toISOString()
    });
    localStorage.setItem('agentic_applications', JSON.stringify(apps));
    return true;
  },
  updateApplicationStatus: (appId, newStatus) => {
    const apps = Store.getApplications();
    const index = apps.findIndex(a => a.id === appId);
    if (index !== -1) {
      apps[index].status = newStatus;
      localStorage.setItem('agentic_applications', JSON.stringify(apps));
    }
  },

  // Calendar
  getEvents: () => {
    const e = localStorage.getItem('agentic_events');
    return e ? JSON.parse(e) : [];
  },
  addEvent: (title, date, description) => {
    const events = Store.getEvents();
    events.push({
      id: "evt-" + Date.now(),
      title,
      date, // YYYY-MM-DD format usually
      description
    });
    localStorage.setItem('agentic_events', JSON.stringify(events));
  },
  deleteEvent: (eventId) => {
    let events = Store.getEvents();
      events = events.filter(e => e.id !== eventId);
    localStorage.setItem('agentic_events', JSON.stringify(events));
  },

  // Notifications
  getNotifications: () => {
    const n = localStorage.getItem('agentic_notifs');
    return n ? JSON.parse(n) : [];
  },
  addNotification: (title, message) => {
    const notifs = Store.getNotifications();
    notifs.push({
      id: "notif-" + Date.now(),
      title,
      message,
      date: new Date().toISOString()
    });
    localStorage.setItem('agentic_notifs', JSON.stringify(notifs));
  }
};

window.Store = Store;
