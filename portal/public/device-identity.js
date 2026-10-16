/* Device identity is operational support data. It is intentionally separate
   from a device key and never exposes raw Android or installation IDs. */
const deviceFleetView=views.devices;
views.devices=async()=>{
  await deviceFleetView();
  const form=document.querySelector('#device-form');
  if(!form||form.querySelector('[name="serialNumber"]'))return;
  const serialField=document.createElement('label');
  serialField.className='full';
  serialField.innerHTML='Asset serial number <small>(optional)</small><input name="serialNumber" maxlength="100" autocomplete="off" placeholder="e.g. tablet serial or asset tag">';
  form.querySelector('button.primary')?.before(serialField);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    event.stopImmediatePropagation();
    const button=event.submitter||form.querySelector('button.primary');
    const values=Object.fromEntries(new FormData(form));
    const serialNumber=String(values.serialNumber||'').trim();
    delete values.serialNumber;
    values.facilityId=facilityId;
    button.disabled=true;
    try{
      const result=await api('devices',{method:'POST',body:JSON.stringify(values)});
      if(serialNumber)await api('devices/update-identity',{method:'POST',body:JSON.stringify({facilityId,deviceId:result.id,serialNumber})});
      await showActivationKey(result);
      await views.devices();
    }catch(error){showError(error);button.disabled=false;}
  },true);
  const [directory,identity]=await Promise.all([
    api(`devices?${query()}&${directoryParams('devices')}`),
    api(`devices/identity?${query()}`),
  ]);
  const identityById=new Map(identity.devices.map(item=>[item.id,item]));
  document.querySelectorAll('.device-actions').forEach((cell,index)=>{
    const device=directory.devices[index];
    if(!device)return;
    const button=document.createElement('button');
    button.type='button';button.className='link';button.textContent='Device identity';
    button.onclick=()=>openDeviceIdentity(device,identityById.get(device.id));
    cell.append(button);
  });
};
function openDeviceIdentity(device,identity={}){
  const dialog=document.createElement('dialog');
  dialog.className='session-dialog';
  const detail=(label,value)=>`<dt>${esc(label)}</dt><dd>${esc(value||'Not reported')}</dd>`;
  dialog.innerHTML=`<form method="dialog"><p class="eyebrow">Device identity</p><h2>${esc(device.label)}</h2><dl>${detail('Asset serial number',identity.serial_number)}${detail('Manufacturer',identity.manufacturer)}${detail('Model',identity.model)}${detail('Operating system',identity.os_version)}${detail('TESS app version',identity.app_version)}${detail('First activated',identity.first_activated_at?date(identity.first_activated_at):null)}${detail('Last device report',identity.last_identity_reported_at?date(identity.last_identity_reported_at):null)}</dl><label>Asset serial number<input name="serialNumber" maxlength="100" value="${esc(identity.serial_number||'')}" autocomplete="off"></label><p class="notice">Android and installation identifiers are retained as secure hashes only. IP addresses are not saved as a device identity.</p><div><button class="primary" type="button" data-save>Save serial number</button><button type="submit">Close</button></div></form>`;
  document.body.append(dialog);
  dialog.querySelector('[data-save]').onclick=async()=>{const button=dialog.querySelector('[data-save]');button.disabled=true;try{await api('devices/update-identity',{method:'POST',body:JSON.stringify({facilityId,deviceId:device.id,serialNumber:dialog.querySelector('[name="serialNumber"]').value})});dialog.close();await views.devices();}catch(error){button.disabled=false;showError(error)}};
  dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
}
