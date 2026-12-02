> - `caption`: `ReactNode` {required} tooltip content
> - `placement`: `top | bottom | right | left` {optional} relative placement of tooltip compared to parent element, defaults to `top`
> - `position`: `start | end | center` {optional} relative shift of tooltip placement compared to parent element, defaults to `center`
> - `status`: `danger | warning | success | notification` {optional} background color of tooltip
> - `margin`: `{ top?: number, bottom?: number, left?: number, right?: number }` {optional} margin around tooltip, defaults to `5px` for all properties
> - `showTimeout`: `number` {optional} delay time in miliseconds for opening of tooltip, applies to both hover and keyboard focus
> - `hideTimeout`: `number` {optional} delay time in miliseconds for closing of tooltip, applies to both pointer leave and blur
> - `zIndex`: `number` {optional} z-index of the tooltip (default is whatever theme.zindex.sticky is set to)
> - `adjustPositionToViewportSize`: `boolean` {optional} should popover position be adjusted to viewport size if calculated position is outside of viewport dimensions, defaults to `false`
