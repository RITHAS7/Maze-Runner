import numpy as np


def update_q_table(
    q_table,
    state,
    action,
    reward,
    next_state,
    done,
    alpha=0.1,
    gamma=0.9
):
    current_q = q_table[state, action]

    if done:
        future_q = 0
    else:
        future_q = np.max(q_table[next_state])

    target = reward + gamma * future_q

    new_q = current_q + alpha * (
        target - current_q
    )

    q_table[state, action] = new_q

    return new_q


def choose_action(q_table, state, epsilon=1.0):
    if np.random.random() < epsilon:
        return np.random.randint(q_table.shape[1])

    values = q_table[state]

    best_actions = np.flatnonzero(
        values == np.max(values)
    )

    return int(np.random.choice(best_actions))
