/* Organisation branding uploads extend the configuration form without removing
   the existing hosted-URL option. The Worker remains authoritative for file
   validation and storage. */
const organisationConfigurationView=views.configuration;
views.configuration=async()=>{
  await organisationConfigurationView();
  const form=document.querySelector('#configuration-form');
  const urlInput=form?.elements?.logoUrl;
  if(!form||!urlInput||form.querySelector('#logo-upload'))return;
  const field=document.createElement('label');
  field.className='full';
  field.innerHTML='Organisation logo<input id="logo-upload" name="logo" type="file" accept="image/png,image/jpeg,image/webp" aria-describedby="logo-upload-help">';
  const help=document.createElement('small');
  help.className='full';
  help.id='logo-upload-help';
  help.textContent='Upload a PNG, JPEG or WebP logo (maximum 2 MB), or keep using the HTTPS logo URL. An uploaded logo is used for this draft.';
  const urlField=urlInput.closest('label');
  urlField.before(field,help);
  const existingSubmit=form.onsubmit;
  form.onsubmit=async event=>{
    event.preventDefault();
    const file=form.elements.logo.files[0];
    if(!file)return existingSubmit.call(form,event);
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size<1||file.size>2*1024*1024){showError(Error('Choose a PNG, JPEG or WebP logo no larger than 2 MB.'));return;}
    const button=event.submitter;
    button.disabled=true;
    try{
      const upload=new FormData();
      upload.set('logo',file);
      const result=await api(`organisation-logo?${query()}`,{method:'POST',body:upload,headers:{}});
      urlInput.value=result.logoUrl;
      await existingSubmit.call(form,event);
    }catch(error){showError(error);button.disabled=false;}
  };
};
