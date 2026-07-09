export async function apiFetch(url, options = {}) {
    const token = localStorage.getItem('token');
    
    // Setup and merge headers
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const fetchOptions = {
        ...options,
        headers
    };

    // Serialize object body dynamically
    if (options.body && typeof options.body === 'object') {
        fetchOptions.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, fetchOptions);

    // Inspect status codes for session expiration or unauthorized roles
    if (response.status === 401 || response.status === 403) {
        try {
            // Clone the response stream to parse JSON without breaking subsequent read streams
            const clone = response.clone();
            const data = await clone.json();

            const isSessionExpired = response.status === 401 || 
                (data.error && (
                    data.error.includes('expired') || 
                    data.error.includes('token') || 
                    data.error.includes('missing')
                ));

            if (isSessionExpired) {
                // Clear session details
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                localStorage.removeItem('isAdmin');

                // Redirect to login if user is in protected views
                const publicRoutes = ['/login', '/signup', '/'];
                if (!publicRoutes.includes(window.location.pathname)) {
                    window.location.href = '/login?expired=true';
                }
            } else if (response.status === 403 && window.location.pathname.startsWith('/admin')) {
                // Non-admin user trying to access admin portal - redirect to learning hub
                window.location.href = '/courses';
            }
        } catch (e) {
            // Fallback for non-JSON response streams
            if (response.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                localStorage.removeItem('isAdmin');
                window.location.href = '/login?expired=true';
            }
        }
    }

    return response;
}
