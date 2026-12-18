const endpoint = new URL('/twirp/github.actions.results.api.v1.CacheService/GetCacheEntryDownloadURL', process.env.ACTIONS_RESULTS_URL).href;
const token = process.env.ACTIONS_RUNTIME_TOKEN;
const key = process.env.TEST_KEY;
const version = process.env.TEST_VERSION;
const UID = 1084802670;
const variants = [
  ['plain', {}],
  ['meta_num', { metadata: { repository_id: UID } }],
  ['meta_str', { metadata: { repository_id: String(UID) } }],
  ['meta_camel', { metadata: { repositoryId: UID } }],
  ['meta_scope1', { metadata: { repository_id: UID, scope: [{ scope: 'refs/heads/dev', permission: 1 }] } }],
  ['meta_scope2', { metadata: { repository_id: UID, scope: [{ scope: 'refs/heads/dev', permission: 2 }] } }],
  ['meta_scope3', { metadata: { repository_id: UID, scope: [{ scope: 'refs/heads/dev', permission: 3 }] } }],
  ['meta_scope7', { metadata: { repository_id: UID, scope: [{ scope: 'refs/heads/dev', permission: 7 }] } }],
  ['meta_scope_home', { metadata: { repository_id: UID, scope: [{ scope: 'refs/heads/main', permission: 3 }] } }],
  ['restore_empty', { restore_keys: [] }],
];
for (const [name, extra] of variants) {
  const r = await fetch(endpoint, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ key, version, ...extra }) });
  const t = await r.text();
  console.log('VAR', name, r.status, t.slice(0, 240));
}
