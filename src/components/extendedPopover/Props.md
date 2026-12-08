> - `content`: `ReactNode` {required} popover content
> - `trigger`: `ReactNode` {optional} popover trigger element, defaults to `<Button><SVGIcon name="burgerMenu" /></Button>`)
> - `placement`: `top | bottom | right | left` {optional} relative placement of popover compared to parent element, defaults to `right`
> - `position`: `start | end | center` {optional} relative shift of popover placement compared to parent element, defaults to `start`
> - `margin`: `{ top?: number, bottom?: number, left?: number, right?: number }` {optional} margin around popover, defaults to `5px` for all properties
> - `clickOutsideToClose`: `boolean` {optional} should popover be closed when clicked outside, defaults to `true`
> - `adjustPositionToViewportSize`: `boolean` {optional} should popover position be adjusted to viewport size if calculated position is outside of viewport dimensions, defaults to `false`
> - `onOpenChange`: `(isOpen: boolean) => void` {optional} callback invoked when the popover opens or closes
