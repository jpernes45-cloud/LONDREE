(function(){
  "use strict";
  // Realtime BOOST for LONDREE (customer)
  var SB_URL = "https://wxkepyqoquhjaizxtfrz.supabase.co";
  var SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4a2VweXFvcXVoamFpenh0ZnJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NjUzNzUsImV4cCI6MjA3NjU0MTM3NX0.lUsgPZDgjlkIZHn58UZvwE-zbAFsj29IqDeQVl6jCkc";
  function getClient(){
    try{ return (window.sb||window.supabase||window.__londree_rt_client)||null; }catch(_){ return null; }
  }
  async function ensureClient(){
    var cli = getClient();
    if (cli && typeof cli.channel === 'function') return cli;
    if (!SB_URL || !SB_KEY) return null;
    try{
      const mod = await import('https://esm.sh/@supabase/supabase-js@2');
      var c = mod.createClient(SB_URL, SB_KEY);
      window.__londree_rt_client = c;
      return c;
    }catch(e){ return null; }
  }
  function isFn(fn){ try{ return typeof fn === 'function'; }catch(_){ return false; } }
  function callRender(){
    var w = window;
    if (isFn(w.renderActive)) w.renderActive();
    if (isFn(w.renderJobs)) w.renderJobs();
    if (isFn(w.render)) w.render();
  }
  var currentChan=null;
  async function attach(){
    var cli = await ensureClient(); if(!cli) return;
    try{ if(currentChan) cli.removeChannel(currentChan); }catch(_){}
    var meCust=null, meShop=null, meRider=null;
    try{ meCust = JSON.parse(localStorage.getItem('londree_customer')||'null'); }catch(_){}
    try{ meShop = JSON.parse(localStorage.getItem('londree_shop')||'null'); }catch(_){}
    try{ meRider = JSON.parse(localStorage.getItem('londree_rider')||'null'); }catch(_){}
    var filter=null, tag='all';
    if(meCust && meCust.id){ filter = "customer_id=eq."+meCust.id; tag='cust-'+meCust.id; }
    else if(meShop && meShop.id){ filter = "shop_id=eq."+meShop.id; tag='shop-'+meShop.id; }
    else if(meRider && meRider.id){ filter = "rider_id=eq."+meRider.id; tag='rider-'+meRider.id; }
    currentChan = cli.channel('rtboost-'+tag)
      .on('postgres_changes', { event:'*', schema:'public', table:'orders', filter: filter||undefined }, function(){ callRender(); })
      .subscribe();
  }
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) attach(); });
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', attach); else attach();
})();