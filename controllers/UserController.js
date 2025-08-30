const { updateUserSchema } = require('../schema/userValidation');

class UsersController {
    getUsers(req, res) {
        const { users } = req;
        const { users: filtered, messages } = req.app.locals.services.users.filterUsers(users, req.query);

        if (messages.length > 0) {
            return res.status(400).json({ messages });
        }

        res.json(filtered);
    }

    async updateUser(req, res) {
        const { error, value } = updateUserSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ error: error.message });
        }

        try {
            const updatedFields = await req.app.locals.services.users.updateUser(req.users, req.params.id, value);
            res.json({
                message: 'User updated successfully',
                updated: updatedFields
            });
        } catch (err) {
            res.status(err.status || 500).json({ error: err.message || 'Internal error' });
        }
    }

    deleteUser(req, res) {
        try {
            req.app.locals.services.users.deleteUser(req.users, req.params.id);
            res.json({ message: 'User deleted successfully' });
        } catch (err) {
            res.status(err.status || 500).json({ error: err.message || 'Internal error' });
        }
    }
}

module.exports = UsersController
