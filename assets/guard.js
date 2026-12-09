async function requireAdmin() {
  const { data, error: errSessao } = await supabaseClient.auth.getSession();
  if (errSessao) console.error('Erro ao ler sessão:', errSessao);
  if (!data.session) { location.href = '/index.html'; return null; }

  const { data: perfil, error: errPerfil } = await supabaseClient
    .from('profiles').select('role,nome').eq('id', data.session.user.id).single();
  if (errPerfil) console.error('Erro ao buscar perfil:', errPerfil);

  if (perfil?.role !== 'admin') { location.href = '/index.html?erro=perfil'; return null; }
  return perfil;
}

async function requireCliente() {
  const { data, error: errSessao } = await supabaseClient.auth.getSession();
  if (errSessao) console.error('Erro ao ler sessão:', errSessao);
  if (!data.session) { location.href = '/index.html'; return null; }

  const { data: perfil, error: errPerfil } = await supabaseClient
    .from('profiles').select('role,nome,cliente_id').eq('id', data.session.user.id).single();
  if (errPerfil) console.error('Erro ao buscar perfil:', errPerfil);

  if (!perfil || perfil.role !== 'cliente' || !perfil.cliente_id) { location.href = '/index.html?erro=perfil'; return null; }
  return perfil;
}

async function sair() {
  await supabaseClient.auth.signOut();
  location.href = '/index.html';
}
