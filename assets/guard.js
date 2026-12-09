async function requireAdmin() {
  const { data } = await supabaseClient.auth.getSession();
  if (!data.session) { location.href = '../index.html'; return null; }
  const { data: perfil } = await supabaseClient
    .from('profiles').select('role,nome').eq('id', data.session.user.id).single();
  if (perfil?.role !== 'admin') { location.href = '../index.html'; return null; }
  return perfil;
}

async function requireCliente() {
  const { data } = await supabaseClient.auth.getSession();
  if (!data.session) { location.href = '../index.html'; return null; }
  const { data: perfil } = await supabaseClient
    .from('profiles').select('role,nome,cliente_id').eq('id', data.session.user.id).single();
  if (!perfil || perfil.role !== 'cliente' || !perfil.cliente_id) { location.href = '../index.html'; return null; }
  return perfil;
}

async function sair() {
  await supabaseClient.auth.signOut();
  location.href = '../index.html';
}
