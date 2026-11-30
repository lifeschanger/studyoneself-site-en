const practice = document.querySelector(".listening");
const sign = practice.querySelector(".listening-art");
const finish = practice.querySelector(".listening-back");
const next = practice.querySelector(".listening-next");
const heading = practice.querySelector(".listening-prompt h3");
const guidance = practice.querySelector(".listening-prompt p");
const label = practice.querySelector(".listening-label");

const steps = [
  {
    name: "near",
    title: "One sound nearby",
    text: "Listen for the nearest sound. It might be your clothes rustling or the hum of the room. Stay with it for a while. If you start thinking about what made it, gently return to the sound itself.",
    action: "Widen the circle"
  },
  {
    name: "far",
    title: "A little farther away",
    text: "Let the nearby sound linger at the edge of your attention. Notice a sound farther away, beyond the door or outside the window. If it’s quiet, listen to that quiet.",
    action: "Listen to it all"
  },
  {
    name: "field",
    title: "The whole space",
    text: "Let sounds near and far come and go together. Stay here for a while. When you feel ready to finish, feel the ground beneath your feet again.",
    action: "Finish the practice"
  }
];

let step = -1;

function completePractice() {
  step = -1;
  practice.dataset.stage = "done";
  heading.textContent = "Come back to what’s around you.";
  guidance.textContent = "Look around and let your gaze settle on something familiar. You can listen like this again on your way somewhere or over a cup of tea.";
  label.textContent = "Listen again";
  finish.hidden = true;
  next.hidden = false;
  sign.focus({preventScroll: true});
}

sign.addEventListener("click", () => {
  if (step === steps.length - 1) {
    completePractice();
    return;
  }
  const current = steps[++step];
  practice.dataset.stage = current.name;
  heading.textContent = current.title;
  guidance.textContent = current.text;
  label.textContent = current.action;
  next.hidden = true;
  finish.hidden = false;
  sign.classList.remove("gesture");
  requestAnimationFrame(() => requestAnimationFrame(() => sign.classList.add("gesture")));
});
finish.addEventListener("click", completePractice);
sign.hidden = false;
