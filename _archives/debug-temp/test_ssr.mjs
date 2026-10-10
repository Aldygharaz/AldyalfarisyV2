import('../dist-ssr/entry-server.js').then(m => {
  try {
    // Call render and if html is empty, inspect why
    const res = m.render('/contoh/kasir');
    console.log('Result HTML length:', res.html.length);
  } catch (err) {
    console.error('Direct render error:', err);
  }
});
