import { Controller } from "@hotwired/stimulus";
import { DotLottieWC } from '@lottiefiles/dotlottie-wc';

export default class extends Controller {
    enter(event: MouseEvent): void {
        let link = event.currentTarget as HTMLElement;
        link?.querySelector<DotLottieWC>('dotlottie-wc')?.dotLottie?.play();
    }

    leave(event: MouseEvent): void {
        let link = event.currentTarget as HTMLElement;
        link?.querySelector<DotLottieWC>('dotlottie-wc')?.dotLottie?.stop();
    }
}
