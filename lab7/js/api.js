async function requestOrders(method = 'GET', id, data) {
    let owner = localStorage.getItem('foodOrdersOwner');
    if (!owner) {
        owner = crypto.randomUUID().replaceAll('-', '');
        localStorage.setItem('foodOrdersOwner', owner);
    }
    const url = id == null ? '/api/orders' : '/api/orders/' + encodeURIComponent(id);
    const headers = { Authorization: 'Bearer ' + owner };
    const options = { method, headers, signal: AbortSignal.timeout(20000) };
    if (data) {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(data);
    }
    const response = await fetch(url, options);
    const result = await response.json().catch(() => null);
    if (!response.ok || !result || result.error) {
        throw new Error(result?.error || 'Сервис заказов недоступен. Попробуйте позже.');
    }
    return result;
}
