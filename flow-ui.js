(function () {
  "use strict";
  const { initial, step } = window.FrameOrchard;
  const app = document.getElementById("app");
  let state = initial();
  const plans = {
    cancel: {
      title: "Cancel Studio",
      review: "Your Studio access continues through 30 June. After that, library access ends and there is no next charge. Your current term has already been paid.",
      confirm: "Confirm cancellation",
      receipt: "Subscription cancelled",
      done: "Your library access continues through 30 June. There is no next subscription charge."
    },
    pause: {
      title: "Pause Studio for one month",
      review: "Your paid access runs through 30 June. No access or charges from 1 to 31 July. Studio access and £24/month billing restart on 1 August unless you cancel first.",
      confirm: "Confirm one-month pause",
      receipt: "Pause scheduled",
      done: "Your pause runs from 1 July through 31 July. Studio access and £24/month billing restart on 1 August if you do not cancel before the restart charge."
    },
    switch: {
      title: "Move to Starter",
      review: "Studio access continues through 30 June. Starting 1 July, Starter costs £12/month. Starter includes loops and overlays, but not project files for future downloads.",
      confirm: "Confirm move to Starter",
      receipt: "Plan change scheduled",
      done: "Starter begins 1 July at £12 per month. Studio remains active through 30 June."
    }
  };
  const heading = (content) => '<h2 tabindex="-1" id="current-step">'+content+'</h2>';
  function draw(focus) {
    let s;
    if (state.phase === "manage") {
      s = '<section class="panel" aria-label="Current subscription"><span class="pill">Active</span><ul class="snapshot"><li>Current plan<b>Studio</b></li><li>Monthly cost<b>£24</b></li><li>Paid through<b>30 June</b></li><li>Next charge<b>1 July</b></li></ul></section>'+
          '<section class="section-title" aria-labelledby="current-step">'+heading("What do you want to do?")+
          '<div class="actions">'+
          '<article class="panel cancel"><h3>Cancel Studio</h3><p>Available through 30 June. No further subscription charges.</p><button class="danger" data-do="review" data-value="cancel">Cancel subscription</button></article>'+
          '<article class="panel"><h3>Pause for one month</h3><p>No access or charge in July. £24/month resumes 1 August.</p><button data-do="review" data-value="pause">Review pause</button></article>'+
          '<article class="panel"><h3>Switch to Starter</h3><p>Loops and overlays, no project files. £12/month from 1 July.</p><button data-do="review" data-value="switch">Review plan change</button></article>'+
          '</div></section>';
    } else if (state.phase === "review") {
      const p = plans[state.action];
      s = '<section class="panel" aria-labelledby="current-step">'+heading(p.title)+'<p>'+p.review+'</p><p>Any assets you already downloaded remain subject to their original licence.</p><div class="buttons"><button class="'+(state.action==="cancel"?"danger":"primary")+'" data-do="confirm">'+p.confirm+'</button><button data-do="back">Go back</button></div></section>';
    } else {
      const p = plans[state.result];
      s = '<section class="panel" aria-labelledby="current-step"><span class="pill">Confirmed in demo</span>'+heading(p.receipt)+'<p>'+p.done+'</p></section>';
      if (state.result === "cancel" && state.survey === null) {
        s += '<form class="panel" id="exit-feedback"><fieldset><legend>Optional: why did you leave?</legend>'+
          '<label><input name="reason" type="radio" value="seasonal">Not using it right now</label>'+
          '<label><input name="reason" type="radio" value="price">It costs more than I need</label>'+
          '<label><input name="reason" type="radio" value="catalogue">I couldn’t find the assets I needed</label>'+
          '<label><input name="reason" type="radio" value="other">Something else</label></fieldset>'+
          '<p class="help">Skipping this question doesn’t change your cancellation.</p>'+
          '<div class="buttons"><button type="submit">Save feedback in this demo</button><button type="button" data-do="skip">Skip feedback</button></div><p id="feedback-status" aria-live="polite"></p></form>';
      } else if (state.result === "cancel" && state.survey !== null) {
        s += '<p class="help" role="status">'+(state.survey==="skipped"?"Feedback skipped.":"Feedback noted in the demo only.")+' Your cancellation remains confirmed.</p>';
      }
      s += '<button class="subtle" data-do="reset">Reset this demo</button>';
    }
    app.innerHTML = s;
    if (focus) document.getElementById("current-step").focus();
  }
  app.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-do]");
    if (!button) return;
    state = step(state, { type: button.dataset.do, value: button.dataset.value });
    draw(true);
  });
  app.addEventListener("submit", (event) => {
    if (event.target.id !== "exit-feedback") return;
    event.preventDefault();
    const value = new FormData(event.target).get("reason");
    if (!value) {
      document.getElementById("feedback-status").textContent = "Choose a reason, or skip this question.";
      return;
    }
    state = step(state, { type: "survey", value });
    draw(true);
  });
  draw(false);
})();
