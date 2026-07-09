import { getAllUsers, updateUserPlanAndStatus } from '../services/userService.js';
import { getPlans, updatePlan, getLogs, createLog, clearAllLogs } from '../services/adminService.js';

export async function listUsers(req, res) {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retrieve registered users list' });
    }
}

export async function editUser(req, res) {
    const { plan, status } = req.body;
    try {
        const user = await updateUserPlanAndStatus(req.params.id, plan, status);
        await createLog({
            type: 'Audit',
            message: `Updated profile for ${user.username} (Plan: ${plan}, Status: ${status})`,
            level: 'info'
        });
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update user profile configurations' });
    }
}

export async function listPlans(req, res) {
    try {
        const plans = await getPlans();
        res.json(plans);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retrieve plans configurations' });
    }
}

export async function editPlan(req, res) {
    const { price, scanLimit, features } = req.body;
    try {
        const plan = await updatePlan(req.params.id, { price, scanLimit, features });
        await createLog({
            type: 'Billing',
            message: `Plan "${plan.name}" parameters updated by Admin (Price: ${price})`,
            level: 'warning'
        });
        res.json(plan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update plan configurations' });
    }
}

export async function listLogs(req, res) {
    try {
        const logs = await getLogs();
        res.json(logs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retrieve system audit logs' });
    }
}

export async function clearLogs(req, res) {
    try {
        await clearAllLogs();
        await createLog({
            type: 'Audit',
            message: 'System audit log timeline was cleared by the administrator',
            level: 'warning'
        });
        res.status(204).end();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to clear system audit logs' });
    }
}
