/*
 * Quantumult X 本地脚本，适用于 goals-api.duolingo.cn 测试环境。
 * 将下面的规则加入现有 [rewrite_local]，并在 [mitm] 的 hostname 列表中追加 goals-api.duolingo.cn。
 *
 * ^https://goals-api\.duolingo\.cn(?::443)?/users/[^/?]+/progress/batch/?(?:\?.*)?$ url script-request-body progress-batch.js
 */

function rewriteProgress(request) {
    const endpoint = /^https:\/\/goals-api\.duolingo\.cn(?::443)?\/users\/[^/?]+\/progress\/batch\/?(?:\?.*)?$/;
    if (request.method !== "POST" || !endpoint.test(request.url) || !request.body) {
        return {};
    }

    let data;
    try {
        data = JSON.parse(request.body);
    } catch (_) {
        return {};
    }
    if (!data || !Array.isArray(data.metric_updates)) return {};

    const accuracyMetrics = new Set([
        "EIGHTY_ACCURACY_LESSONS",
        "NINETY_ACCURACY_LESSONS",
        "PERFECT_LESSONS"
    ]);
    const missing = new Set(accuracyMetrics);
    let changed = false;

    for (const item of data.metric_updates) {
        if (!item || typeof item !== "object") continue;
        // 三项准确率指标缺失时补 1，已有值为 0 时改为 1，其他值保留。
        if (accuracyMetrics.has(item.metric)) {
            missing.delete(item.metric);
            if (item.quantity === 0) {
                item.quantity = 1;
                changed = true;
            }
        } else if (item.metric === "SECONDS_SPENT_LEARNING" && Number.isFinite(item.quantity)) {
            const seconds = item.quantity * 10;
            if (Number.isFinite(seconds) && seconds !== item.quantity) {
                item.quantity = seconds;
                changed = true;
            }
        }
    }

    for (const metric of missing) {
        data.metric_updates.push({ metric, quantity: 1 });
        changed = true;
    }

    return changed ? { body: JSON.stringify(data) } : {};
}

$done(rewriteProgress($request));
