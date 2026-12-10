const user1 = { nome: 'Alice' };
const user2 = { nome: 'Bob' };

// Não é tão interessante ter essa array porque mantém as referências em memória e evita a coleta do lixo
const activeUsers = new Set();
const sessions = new WeakMap();
const stats = new Map();

function* sessionTimer(duration) {
  const startTime = Date.now();
  const endTime = startTime + duration * 1000;

  yield `Sessão ativa - restante: ${duration} s`;

  const remainTime = (endTime - Date.now()) / 1000;

  // isso gera um generator a cada tick, isso é descenessário e pode causar overhead, utilizando while é mais EFICIENTE, DIRETO e IDIOMÁTICO
  if (remainTime > 0) {
    yield* sessionTimer(remainTime);
  }

  return 'Sessão expirada';
}

function startSession(user, duration) {
  activeUsers.add(user);
  sessions.set(user, sessionTimer(duration));
  stats.set(user, { acessos: 0 });
}

function tickAllSessions() {
  activeUsers.forEach((user) => {
    const currentSession = sessions.get(user).next();
    console.log(`${user.nome}: ${currentSession.value}`);

    if (!currentSession.done) {
      const currentStats = stats.get(user);
      stats.set(user, { acessos: currentStats.acessos + 1 });
      console.log(`Acessos ${user.nome}: ${stats.get(user).acessos}`);
    } else {
      logout(user);
    }
  });
}

function logout(user) {
  sessions.delete(user);
  stats.delete(user);
  activeUsers.delete(user);
}

function isSessionActive(user) {
  return sessions.has(user);
}

startSession(user1, 10);
startSession(user2, 2);

const interval = setInterval(() => {
  if (activeUsers.size > 0) {
    tickAllSessions();
  } else {
    console.log('Não há mais sessões ativas');
    clearInterval(interval);
  }
}, 1000);
